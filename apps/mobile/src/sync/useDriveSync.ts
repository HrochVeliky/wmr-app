import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AppState } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { armyStamp, BackupError, DriveClient, DriveError, syncWithDrive } from "@wmr/core";
import type { ArmyState } from "@wmr/core";
import { AuthCancelledError, AuthRequiredError, googleAuth } from "./auth.ts";
import { nextSyncDelay } from "./schedule.ts";

/**
 * Volitelná synchronizace armád přes Google Disk. Dokud ji uživatel nezapne, nic se nenačítá
 * a appka s Googlem nekomunikuje. Synchronizuje se při spuštění, při návratu do appky, při
 * odchodu z appky nebo z detailu armády, po změně a ručně. Chyby se nehlásí oknem, jen stavem
 * (Nastavení, ikony). Kdy přesně po změně: schedule.ts; celá logika: docs/sync-logic.md.
 */
const KEY = "wmr.sync.v1";

export type SyncStatus = "off" | "idle" | "syncing" | "ok" | "offline" | "auth" | "newer" | "error";

interface SyncInfo {
  enabled: boolean;
  email: string | null;
  lastSyncAt: string | null;
  /** Verze armád, které jsou na Disku (uid → čas poslední změny). */
  synced: Record<string, string>;
}

const OFF: SyncInfo = { enabled: false, email: null, lastSyncAt: null, synced: {} };

export interface DriveSync {
  enabled: boolean;
  email: string | null;
  lastSyncAt: string | null;
  status: SyncStatus;
  /** Je současná verze armády na Disku? */
  isSynced: (uid: string, stamp: string) => boolean;
  /** Přihlásit a zapnout (po klepnutí). Vrací false, když uživatel přihlášení zrušil. */
  connect: () => Promise<boolean>;
  /** Synchronizovat teď (po klepnutí; smí ukázat přihlášení). */
  syncNow: () => Promise<void>;
  /** Poslat neodeslané změny hned (odchod z detailu armády). Bez změn nic nedělá. */
  flush: () => void;
  /** Vypnout; `deleteRemote` = smazat i soubor na Disku. Místní armády zůstávají. */
  disconnect: (deleteRemote: boolean) => Promise<void>;
}

/** Podpis stavu: mění se jen se změnou armád nebo smazání (ne s pořadím). */
export function stateSignature(s: ArmyState): string {
  const a = s.armies.map((x) => `${x.uid}@${armyStamp(x.list)}`).sort();
  const d = s.deleted.map((x) => `${x.uid}-${x.deletedAt}`).sort();
  return `${a.join(",")}|${d.join(",")}`;
}

export function useDriveSync(opts: {
  loaded: boolean;
  /** Mění se s každou změnou armád (spouští odložené synchronizace). */
  changeKey: unknown;
  getState: () => ArmyState;
  /** Uloží výsledek synchronizace (sloučí ho s případnými změnami, které mezitím vznikly). */
  apply: (state: ArmyState) => ArmyState;
  newUid: () => string;
  app?: string;
}): DriveSync {
  const [info, setInfo] = useState<SyncInfo>(OFF);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState<SyncStatus>("off");
  const infoRef = useRef(info);
  infoRef.current = info;
  const optsRef = useRef(opts);
  optsRef.current = opts;
  const running = useRef<Promise<void> | null>(null);
  const again = useRef(false);
  const lastSig = useRef("");
  const firstPendingAt = useRef<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const save = useCallback((next: SyncInfo) => {
    infoRef.current = next;
    setInfo(next);
    AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => {});
  }, []);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        const s = raw ? ({ ...OFF, ...(JSON.parse(raw) as Partial<SyncInfo>) } as SyncInfo) : OFF;
        infoRef.current = s;
        setInfo(s);
        setStatus(s.enabled ? "idle" : "off");
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  const run = useCallback((interactive: boolean): Promise<void> => {
    if (!infoRef.current.enabled) return Promise.resolve();
    if (running.current) {
      again.current = true;
      return running.current;
    }
    clearTimeout(timer.current);
    const task = (async () => {
      setStatus("syncing");
      try {
        const auth = googleAuth();
        const client = new DriveClient({ fetch: (u, i) => fetch(u, i), getToken: (refresh) => auth.getToken(refresh, interactive) });
        const o = optsRef.current;
        const out = await syncWithDrive(client, o.getState(), { newUid: o.newUid, app: o.app });
        const final = o.apply(out.state);
        // Na Disku je výsledek synchronizace; co se mezitím změnilo, dožene další běh.
        const synced = Object.fromEntries(out.state.armies.map((a) => [a.uid, armyStamp(a.list)]));
        if (infoRef.current.enabled) save({ ...infoRef.current, synced, lastSyncAt: new Date().toISOString() });
        lastSig.current = stateSignature(out.state);
        firstPendingAt.current = null;
        if (stateSignature(final) !== lastSig.current) again.current = true;
        setStatus("ok");
      } catch (e) {
        setStatus(
          e instanceof AuthRequiredError || e instanceof AuthCancelledError || (e instanceof DriveError && e.auth)
            ? "auth"
            : e instanceof BackupError
              ? "newer"
              : e instanceof DriveError
                ? "error"
                : "offline",
        );
      } finally {
        running.current = null;
      }
      if (again.current) {
        again.current = false;
        // Změny z doby synchronizace: stejné čekání jako po běžné změně.
        firstPendingAt.current ??= Date.now();
        timer.current = setTimeout(() => run(false), nextSyncDelay(Date.now(), firstPendingAt.current));
      }
    })();
    running.current = task;
    return task;
  }, [save]);

  // Při spuštění a při návratu do appky.
  useEffect(() => {
    if (!ready || !opts.loaded || !info.enabled) return;
    run(false);
    const sub = AppState.addEventListener("change", (s) => {
      if (s === "active") run(false);
      // Odchod z appky: neodeslané změny poslat hned, ať jsou na Disku i bez návratu.
      else if (firstPendingAt.current !== null) run(false);
    });
    return () => sub.remove();
  }, [ready, opts.loaded, info.enabled, run]);

  // Po změně armád: 10 s klidu, nejpozději minutu po první neodeslané změně (kromě změn, které přinesla sama synchronizace).
  useEffect(() => {
    if (!ready || !opts.loaded || !infoRef.current.enabled) return;
    if (stateSignature(optsRef.current.getState()) === lastSig.current) {
      firstPendingAt.current = null;
      return;
    }
    const now = Date.now();
    firstPendingAt.current ??= now;
    const delay = nextSyncDelay(now, firstPendingAt.current);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => run(false), delay);
    return () => clearTimeout(timer.current);
  }, [opts.changeKey, ready, opts.loaded, run]);

  const connect = useCallback(async () => {
    try {
      const auth = googleAuth();
      let { email } = await auth.connect();
      if (!email) email = await new DriveClient({ fetch: (u, i) => fetch(u, i), getToken: (r) => auth.getToken(r, true) }).accountEmail();
      save({ ...OFF, enabled: true, email });
      await run(true);
      return true;
    } catch (e) {
      if (e instanceof AuthCancelledError) return false;
      setStatus("error");
      return false;
    }
  }, [run, save]);

  const disconnect = useCallback(
    async (deleteRemote: boolean) => {
      const auth = googleAuth();
      const email = infoRef.current.email;
      if (deleteRemote) {
        const client = new DriveClient({ fetch: (u, i) => fetch(u, i), getToken: (r) => auth.getToken(r, true) });
        const file = await client.find();
        if (file) await client.remove(file.id);
      }
      await auth.disconnect(true, email).catch(() => {});
      save(OFF);
      lastSig.current = "";
      setStatus("off");
    },
    [save],
  );

  const isSynced = useCallback((uid: string, stamp: string) => info.enabled && info.synced[uid] === stamp, [info]);

  const syncNow = useCallback(() => run(true), [run]);
  const flush = useCallback(() => {
    if (firstPendingAt.current !== null || again.current) run(false);
  }, [run]);
  return useMemo(
    () => ({ enabled: info.enabled, email: info.email, lastSyncAt: info.lastSyncAt, status, isSynced, connect, syncNow, flush, disconnect }),
    [info, status, isSynced, connect, syncNow, flush, disconnect],
  );
}
