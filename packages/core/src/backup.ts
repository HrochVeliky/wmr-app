import { decodeArmy, encodeArmy, importArmy, isTimestamp, nowTimestamp } from "./share.ts";
import type { ArmyList } from "./types.ts";

/**
 * Záloha a slučování armád mezi zařízeními.
 *
 * Soubor zálohy (a později i soubor synchronizace na Google Disku) je JSON:
 *
 *   { "format": "wmr-armies-backup", "version": 1, "exportedAt": "…", "app": "0.1.0",
 *     "armies": [{ "uid": "…", "code": "WMR2:…", "updatedAt": "…", "importedAt": "…" }],
 *     "deleted": [{ "uid": "…", "deletedAt": "…" }] }
 *
 * Obsah armády je sdílecí kód WMR2 (stejná validace jako při sdílení). `uid` je trvalé globální id
 * armády, podle kterého se slučují kopie z různých zařízení. `deleted` jsou záznamy o smazání
 * (tombstones) pro synchronizaci; ruční záloha je neobsahuje.
 */
export const BACKUP_FORMAT = "wmr-armies-backup";
export const BACKUP_VERSION = 1;

/** Armáda s globálním id. */
export interface SyncArmy {
  uid: string;
  list: ArmyList;
}

/** Záznam o smazání armády. */
export interface Tombstone {
  uid: string;
  deletedAt: string;
}

/** Stav armád pro slučování: armády a záznamy o smazání. */
export interface ArmyState {
  armies: SyncArmy[];
  deleted: Tombstone[];
}

export interface BackupArmy {
  uid: string;
  code: string;
  updatedAt?: string;
  importedAt?: string;
}

export interface BackupFile {
  format: typeof BACKUP_FORMAT;
  version: number;
  exportedAt: string;
  app?: string;
  armies: BackupArmy[];
  deleted?: Tombstone[];
}

export class BackupError extends Error {}

const UID_RE = /^[A-Za-z0-9-]{8,64}$/;

/** Je text platné globální id armády? (UUID nebo podobné id z písmen, číslic a pomlček.) */
export function isUid(value: unknown): value is string {
  return typeof value === "string" && UID_RE.test(value);
}

/** Vytvoří soubor zálohy. Záznamy o smazání jen s `includeDeleted` (synchronizace). */
export function createBackup(state: ArmyState, opts: { now?: string; app?: string; includeDeleted?: boolean } = {}): BackupFile {
  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: opts.now ?? nowTimestamp(),
    ...(opts.app ? { app: opts.app } : {}),
    armies: state.armies.map(({ uid, list }) => ({
      uid,
      code: encodeArmy(list),
      ...(list.updatedAt ? { updatedAt: list.updatedAt } : {}),
      ...(list.importedAt ? { importedAt: list.importedAt } : {}),
    })),
    ...(opts.includeDeleted ? { deleted: state.deleted.map(({ uid, deletedAt }) => ({ uid, deletedAt })) } : {}),
  };
}

/** Výsledek načtení zálohy: platné armády, záznamy o smazání a popis chybných záznamů. */
export interface ParsedBackup extends ArmyState {
  errors: string[];
  /** Vstup byl starý textový formát (jeden kód WMR2 na řádek) nebo jediný kód. */
  legacy: boolean;
}

/**
 * Načte zálohu: JSON ve formátu wmr-armies-backup, nebo text s kódy WMR2 (jeden na řádek).
 * Kódy bez uid (text, sdílený kód) jsou kopie: dostanou nové uid z `newUid` a datum importu `now`.
 * Chybné záznamy přeskočí a popíše v `errors`; neznámý formát nebo novější verze vyhodí BackupError.
 */
export function parseBackup(text: string, newUid: () => string, now: string = nowTimestamp()): ParsedBackup {
  const trimmed = text.trim();
  if (trimmed.startsWith("{")) return parseJson(trimmed);
  const armies: SyncArmy[] = [];
  const errors: string[] = [];
  for (const line of trimmed.split(/\s*\n\s*/).filter((l) => l.trim())) {
    try {
      armies.push({ uid: newUid(), list: importArmy(line, now) });
    } catch (e) {
      errors.push(`${line.slice(0, 40)}… (${(e as Error).message})`);
    }
  }
  return { armies, deleted: [], errors, legacy: true };
}

function parseJson(text: string): ParsedBackup {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new BackupError("Not a valid backup file");
  }
  const file = data as Partial<BackupFile> | null;
  if (!file || typeof file !== "object" || file.format !== BACKUP_FORMAT) throw new BackupError("Not a WMR armies backup");
  if (typeof file.version !== "number" || file.version < 1) throw new BackupError("Invalid backup version");
  if (file.version > BACKUP_VERSION) throw new BackupError("Backup is from a newer app version");
  if (!Array.isArray(file.armies)) throw new BackupError("Backup has no armies");
  const armies: SyncArmy[] = [];
  const errors: string[] = [];
  const seen = new Set<string>();
  for (const a of file.armies as Partial<BackupArmy>[]) {
    try {
      if (!a || !isUid(a.uid)) throw new BackupError("Invalid army uid");
      if (seen.has(a.uid)) throw new BackupError("Duplicate army uid");
      if (typeof a.code !== "string") throw new BackupError("Missing army code");
      const ts = (t: unknown, what: string) => {
        if (t === undefined) return undefined;
        if (typeof t !== "string" || !isTimestamp(t)) throw new BackupError(`Invalid ${what}`);
        return t;
      };
      const updatedAt = ts(a.updatedAt, "updatedAt");
      const importedAt = ts(a.importedAt, "importedAt");
      const list: ArmyList = { ...decodeArmy(a.code), ...(updatedAt ? { updatedAt } : {}), ...(importedAt ? { importedAt } : {}) };
      seen.add(a.uid);
      armies.push({ uid: a.uid, list });
    } catch (e) {
      errors.push(`${String(a?.code ?? a?.uid ?? "?").slice(0, 40)}… (${(e as Error).message})`);
    }
  }
  const deleted = (Array.isArray(file.deleted) ? file.deleted : []).filter(
    (d): d is Tombstone => !!d && isUid(d.uid) && typeof d.deletedAt === "string" && isTimestamp(d.deletedAt),
  );
  return { armies, deleted, errors, legacy: false };
}

/** Čas poslední změny armády (úprava, jinak vytvoření). Časy ISO v UTC lze porovnávat jako text. */
export function armyStamp(list: ArmyList): string {
  return list.updatedAt ?? list.createdAt;
}

/** Obsah armády pro porovnání (kód + čas úpravy; datum importu je jen místní údaj). */
function contentKey(list: ArmyList): string {
  return `${encodeArmy(list)}|${list.updatedAt ?? ""}`;
}

/** Která ze dvou verzí stejné armády vyhraje: novější; při shodném čase deterministicky větší obsah. */
function newer(a: ArmyList, b: ArmyList): ArmyList {
  const sa = armyStamp(a);
  const sb = armyStamp(b);
  if (sa !== sb) return sa > sb ? a : b;
  return contentKey(a) >= contentKey(b) ? a : b;
}

export interface MergeOptions {
  /**
   * "sync": záznamy o smazání z obou stran platí (synchronizace).
   * "import": ruční obnova ze souboru – nic se nemaže; armáda, kterou zde uživatel dřív smazal,
   * se obnoví (dostane čas úpravy `now`, aby ji pozdější synchronizace znovu nesmazala).
   */
  mode: "sync" | "import";
  now?: string;
}

export interface MergeResult {
  state: ArmyState;
  /** Armády nově přidané do místního stavu. */
  added: number;
  /** Místní armády nahrazené novější verzí. */
  updated: number;
  /** Místní armády smazané podle záznamu o smazání. */
  removed: number;
  /** Příchozí armády, které už tu byly ve stejné nebo novější verzi. */
  unchanged: number;
  /** Liší se výsledek od místního stavu? (Je třeba ho uložit.) */
  localChanged: boolean;
  /** Liší se výsledek od příchozího stavu? (Při synchronizaci je třeba ho nahrát.) */
  incomingChanged: boolean;
}

/**
 * Sloučí místní stav s příchozím (soubor zálohy nebo synchronizace) armádu po armádě podle `uid`.
 * Pořadí armád: místní v původním pořadí, nové příchozí na začátku.
 */
export function mergeArmies(local: ArmyState, incoming: ArmyState, opts: MergeOptions): MergeResult {
  const now = opts.now ?? nowTimestamp();
  const sync = opts.mode === "sync";

  // Záznamy o smazání: sjednocení, u stejného uid pozdější.
  const tombs = new Map<string, string>();
  for (const d of [...local.deleted, ...(sync ? incoming.deleted : [])]) {
    const prev = tombs.get(d.uid);
    if (!prev || d.deletedAt > prev) tombs.set(d.uid, d.deletedAt);
  }

  const localById = new Map(local.armies.map((a) => [a.uid, a.list]));
  const incomingById = new Map(incoming.armies.map((a) => [a.uid, a.list]));
  let added = 0;
  let updated = 0;
  let removed = 0;
  let unchanged = 0;
  let incomingChanged = false;

  const result = new Map<string, ArmyList>();
  const fresh: SyncArmy[] = [];

  for (const { uid, list } of local.armies) {
    const other = incomingById.get(uid);
    const winner = other ? newer(list, other) : list;
    const deletedAt = tombs.get(uid);
    if (deletedAt !== undefined && deletedAt >= armyStamp(winner)) {
      removed++;
      if (other) incomingChanged = true;
      continue;
    }
    if (!other) incomingChanged = true;
    else if (winner !== list) updated++;
    else {
      unchanged++;
      if (contentKey(list) !== contentKey(other)) incomingChanged = true;
    }
    result.set(uid, winner);
  }

  for (const { uid, list } of incoming.armies) {
    if (localById.has(uid)) continue;
    let item = list;
    const deletedAt = tombs.get(uid);
    if (deletedAt !== undefined && deletedAt >= armyStamp(list)) {
      if (sync) {
        incomingChanged = true;
        continue;
      }
      // Ruční obnova armády, která tu byla smazána.
      item = { ...list, updatedAt: now };
      tombs.delete(uid);
      incomingChanged = true;
    } else if (deletedAt !== undefined) {
      // Armáda upravená po smazání přežije; záznam o smazání už neplatí.
      tombs.delete(uid);
    }
    added++;
    fresh.push({ uid, list: item });
  }

  // Záznamy o smazání, které přebila novější úprava, se zahodí.
  for (const [uid, list] of result) {
    const deletedAt = tombs.get(uid);
    if (deletedAt !== undefined && deletedAt < armyStamp(list)) tombs.delete(uid);
  }

  const armies: SyncArmy[] = [...fresh, ...[...result].map(([uid, list]) => ({ uid, list }))];
  const deleted: Tombstone[] = [...tombs].map(([uid, deletedAt]) => ({ uid, deletedAt })).sort((a, b) => a.uid.localeCompare(b.uid));
  const localChanged = added > 0 || updated > 0 || removed > 0 || !sameTombs(local.deleted, deleted);
  if (sync && !sameTombs(incoming.deleted, deleted)) incomingChanged = true;
  return { state: { armies, deleted }, added, updated, removed, unchanged, localChanged, incomingChanged };
}

function sameTombs(a: Tombstone[], b: Tombstone[]): boolean {
  if (a.length !== b.length) return false;
  const m = new Map(a.map((d) => [d.uid, d.deletedAt]));
  return b.every((d) => m.get(d.uid) === d.deletedAt);
}
