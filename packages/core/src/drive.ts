import { createBackup, mergeArmies, parseBackup } from "./backup.ts";
import type { ArmyState, MergeResult } from "./backup.ts";
import { nowTimestamp } from "./share.ts";

/**
 * Synchronizace armád přes Google Disk uživatele (skrytá složka aplikace, scope drive.appdata).
 * Jen REST API Drive v3 přes `fetch`; přihlášení a získání access tokenu řeší appka.
 *
 * Postup: stáhnout armies.json → sloučit s místním stavem (mergeArmies, režim sync) →
 * nahrát, pokud se výsledek liší. Před nahráním se ověří, že soubor mezitím nezměnilo jiné
 * zařízení (pole `version`); jinak se postup opakuje. Místní data jsou vždy hlavní kopie:
 * když se nahrání nepovede, nic se neztratí a příští synchronizace to dožene.
 */
export const DRIVE_SCOPE = "https://www.googleapis.com/auth/drive.appdata";
export const SYNC_FILE_NAME = "armies.json";

const API = "https://www.googleapis.com/drive/v3";
const UPLOAD = "https://www.googleapis.com/upload/drive/v3";

/** Minimální podoba `fetch`, aby šla v testech nahradit. */
export type FetchLike = (url: string, init?: { method?: string; headers?: Record<string, string>; body?: string }) => Promise<{
  ok: boolean;
  status: number;
  text: () => Promise<string>;
}>;

/** Chyba při komunikaci s Diskem. `auth` = token neplatí (je třeba se znovu přihlásit). */
export class DriveError extends Error {
  readonly status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
  get auth(): boolean {
    return this.status === 401 || this.status === 403;
  }
}

export interface DriveFileMeta {
  id: string;
  version: string;
}

export interface DriveClientOptions {
  fetch: FetchLike;
  /** Vrátí platný access token; `refresh` = předchozí token dostal 401, zkus nový. */
  getToken: (refresh: boolean) => Promise<string>;
}

/** Tenký klient pro soubor synchronizace ve složce appDataFolder. */
export class DriveClient {
  private readonly opts: DriveClientOptions;
  constructor(opts: DriveClientOptions) {
    this.opts = opts;
  }

  private async call(url: string, init: { method?: string; headers?: Record<string, string>; body?: string } = {}): Promise<string> {
    for (let attempt = 0; ; attempt++) {
      const token = await this.opts.getToken(attempt > 0);
      const res = await this.opts.fetch(url, { ...init, headers: { ...init.headers, Authorization: `Bearer ${token}` } });
      if (res.status === 401 && attempt === 0) continue;
      const body = await res.text();
      if (!res.ok) throw new DriveError(`Drive ${init.method ?? "GET"} failed: ${res.status}`, res.status);
      return body;
    }
  }

  /** Najde soubor synchronizace (nejnovější, kdyby jich omylem bylo víc). */
  async find(): Promise<DriveFileMeta | null> {
    const q = encodeURIComponent(`name='${SYNC_FILE_NAME}' and trashed=false`);
    const body = await this.call(`${API}/files?spaces=appDataFolder&q=${q}&orderBy=modifiedTime%20desc&pageSize=10&fields=files(id%2Cversion)`);
    const files = (JSON.parse(body) as { files?: DriveFileMeta[] }).files ?? [];
    return files[0] ?? null;
  }

  async meta(id: string): Promise<DriveFileMeta> {
    return JSON.parse(await this.call(`${API}/files/${encodeURIComponent(id)}?fields=id%2Cversion`)) as DriveFileMeta;
  }

  async download(id: string): Promise<string> {
    return this.call(`${API}/files/${encodeURIComponent(id)}?alt=media`);
  }

  async create(content: string): Promise<DriveFileMeta> {
    const boundary = "wmr-sync-boundary";
    const body = [
      `--${boundary}`,
      "Content-Type: application/json; charset=UTF-8",
      "",
      JSON.stringify({ name: SYNC_FILE_NAME, parents: ["appDataFolder"], mimeType: "application/json" }),
      `--${boundary}`,
      "Content-Type: application/json; charset=UTF-8",
      "",
      content,
      `--${boundary}--`,
      "",
    ].join("\r\n");
    const res = await this.call(`${UPLOAD}/files?uploadType=multipart&fields=id%2Cversion`, {
      method: "POST",
      headers: { "Content-Type": `multipart/related; boundary=${boundary}` },
      body,
    });
    return JSON.parse(res) as DriveFileMeta;
  }

  async update(id: string, content: string): Promise<DriveFileMeta> {
    const res = await this.call(`${UPLOAD}/files/${encodeURIComponent(id)}?uploadType=media&fields=id%2Cversion`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json; charset=UTF-8" },
      body: content,
    });
    return JSON.parse(res) as DriveFileMeta;
  }

  async remove(id: string): Promise<void> {
    await this.call(`${API}/files/${encodeURIComponent(id)}`, { method: "DELETE" });
  }

  /** E-mail přihlášeného účtu (pro zobrazení v Nastavení). */
  async accountEmail(): Promise<string | null> {
    try {
      const body = JSON.parse(await this.call(`${API}/about?fields=user(emailAddress)`)) as { user?: { emailAddress?: string } };
      return body.user?.emailAddress ?? null;
    } catch {
      return null;
    }
  }
}

export interface SyncOutcome {
  /** Sloučený stav: uložit jako místní stav. */
  state: ArmyState;
  merge: MergeResult;
  /** Nahrálo se na Disk? */
  uploaded: boolean;
  /** Chybné záznamy v souboru na Disku (přeskočené). */
  remoteErrors: number;
}

/**
 * Jedna synchronizace. `newUid` je potřeba jen pro případ, že by na Disku byl starý textový formát.
 * Vyhazuje DriveError (síť, přihlášení) nebo BackupError (soubor z novější verze appky).
 */
export async function syncWithDrive(
  client: DriveClient,
  local: ArmyState,
  opts: { newUid: () => string; app?: string; now?: () => string; maxAttempts?: number },
): Promise<SyncOutcome> {
  const now = opts.now ?? nowTimestamp;
  const maxAttempts = opts.maxAttempts ?? 3;
  for (let attempt = 1; ; attempt++) {
    const file = await client.find();
    const remoteText = file ? await client.download(file.id) : null;
    const remote = remoteText ? parseBackup(remoteText, opts.newUid) : { armies: [], deleted: [], errors: [], legacy: false };
    const merge = mergeArmies(local, remote, { mode: "sync", now: now() });
    if (!file || merge.incomingChanged || remote.errors.length > 0) {
      const content = JSON.stringify(createBackup(merge.state, { now: now(), app: opts.app, includeDeleted: true }));
      if (!file) {
        await client.create(content);
      } else {
        // Jiné zařízení mezitím soubor změnilo? Pak znovu stáhnout a sloučit.
        const current = await client.meta(file.id);
        if (current.version !== file.version && attempt < maxAttempts) continue;
        await client.update(file.id, content);
      }
      return { state: merge.state, merge, uploaded: true, remoteErrors: remote.errors.length };
    }
    return { state: merge.state, merge, uploaded: false, remoteErrors: 0 };
  }
}
