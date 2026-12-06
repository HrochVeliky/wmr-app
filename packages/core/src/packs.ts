import { PACK_SCHEMA, validatePack } from "@wmr/data";
import type { ArmyDefinition, DataPack, PackIndex, PackIndexEntry } from "@wmr/data";
import type { ArmyList } from "./types.ts";

/**
 * Správa datových balíčků: stažení, ověření, uložení, přepínání.
 * Žádné I/O není natvrdo – úložiště, síť i hashování se vkládají zvenku,
 * takže totéž běží v telefonu i v testech.
 */

export class PackError extends Error {}

/** Horní meze proti zneužití / omylem obřím souborům. */
export const MAX_PACK_CHARS = 5_000_000;
export const MAX_INDEX_CHARS = 200_000;

export const packRef = (p: { id: string; version: string }): string => `${p.id}@${p.version}`;

export function parsePackRef(ref: string): { id: string; version: string } | null {
  const m = /^([a-z0-9-]+)@([A-Za-z0-9][A-Za-z0-9.+-]*)$/.exec(ref);
  return m ? { id: m[1]!, version: m[2]! } : null;
}

/** Úložiště nainstalovaných (stažených nebo importovaných) balíčků. Přibalený balíček se sem neukládá. */
export interface PackStore {
  list(): Promise<DataPack[]>;
  put(pack: DataPack): Promise<void>;
  remove(ref: string): Promise<void>;
  getActive(): Promise<string | null>;
  setActive(ref: string): Promise<void>;
}

export interface PackManagerOptions {
  /** Balíček dodaný s aplikací; funguje offline a nejde odstranit. */
  bundled: DataPack;
  store: PackStore;
  /** Stáhne text z HTTPS URL (v appce `fetch(url).then(r => r.text())`). */
  fetchText: (url: string) => Promise<string>;
  /** SHA-256 hex textu (UTF-8). */
  sha256: (text: string) => Promise<string>;
  /** Absolutní HTTPS adresa index.json. */
  indexUrl: string;
  /** Nejvyšší schéma balíčků, které appka umí; výchozí PACK_SCHEMA. */
  supportedSchema?: number;
}

export interface UpdateCheck {
  /** Balíčky, které ještě nemáš a appka je umí použít. */
  available: PackIndexEntry[];
  /** Balíčky v novějším formátu – vyžadují aktualizaci appky. */
  incompatible: PackIndexEntry[];
}

export interface ResolvedArmy {
  pack: DataPack;
  def: ArmyDefinition | undefined;
  /** true = použil se přesně ten balíček, ke kterému je armáda připnutá. */
  exact: boolean;
  /** Balíček, ke kterému je armáda připnutá. */
  wanted: string;
}

/** Ke kterému balíčku armáda patří: připnutý, jinak aktivní. Čistá funkce – použitelná i v UI. */
export function resolveArmy(list: ArmyList, installed: DataPack[], active: DataPack): ResolvedArmy {
  const exact = installed.find((p) => packRef(p) === list.pack);
  const pack = exact ?? active;
  return { pack, def: pack.armies.find((a) => a.id === list.armyId), exact: exact !== undefined, wanted: list.pack };
}

const HEX64 = /^[0-9a-f]{64}$/;

export function parseIndex(text: string): PackIndex {
  if (text.length > MAX_INDEX_CHARS) throw new PackError("Index is too large");
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new PackError("Index is not valid JSON");
  }
  const o = raw as Partial<PackIndex> | null;
  if (!o || typeof o !== "object" || typeof o.schema !== "number" || !Array.isArray(o.packs)) throw new PackError("Index has the wrong shape");
  const packs: PackIndexEntry[] = [];
  for (const e of o.packs as unknown[]) {
    const p = e as Partial<PackIndexEntry> | null;
    const ok =
      p &&
      typeof p.id === "string" &&
      /^[a-z0-9-]+$/.test(p.id) &&
      typeof p.name === "string" &&
      (p.channel === "stable" || p.channel === "experimental") &&
      typeof p.version === "string" &&
      parsePackRef(`${p.id}@${p.version}`) !== null &&
      typeof p.schema === "number" &&
      typeof p.url === "string" &&
      typeof p.sha256 === "string" &&
      HEX64.test(p.sha256) &&
      typeof p.bytes === "number" &&
      Array.isArray(p.armies);
    if (!ok) continue; // nesrozumitelný záznam přeskočíme, zbytek indexu zůstane použitelný
    packs.push(p as PackIndexEntry);
  }
  return { schema: o.schema, generatedAt: String(o.generatedAt ?? ""), packs };
}

/** Povolené jsou jen relativní cesty pod složkou index.json (žádné `..`, žádné cizí servery). */
export function resolvePackUrl(indexUrl: string, relative: string): string {
  if (!indexUrl.startsWith("https://")) throw new PackError("Index URL must be https");
  if (/^[a-z][a-z0-9+.-]*:/i.test(relative) || relative.startsWith("/") || relative.includes("..") || relative.includes("\\")) {
    throw new PackError("Pack URL must be a relative path");
  }
  return indexUrl.slice(0, indexUrl.lastIndexOf("/") + 1) + relative;
}

export class PackManager {
  private opts: PackManagerOptions;

  constructor(opts: PackManagerOptions) {
    this.opts = opts;
  }

  private get supported(): number {
    return this.opts.supportedSchema ?? PACK_SCHEMA;
  }

  /** Přibalený + nainstalované balíčky (přibalený první). */
  async installed(): Promise<DataPack[]> {
    const out = [this.opts.bundled];
    const seen = new Set([packRef(this.opts.bundled)]);
    for (const p of await this.opts.store.list()) {
      const r = packRef(p);
      if (!seen.has(r)) {
        seen.add(r);
        out.push(p);
      }
    }
    return out;
  }

  /** Aktivní balíček; když zvolený zmizel (smazán), spadne na přibalený. */
  async getActive(): Promise<DataPack> {
    const ref = await this.opts.store.getActive();
    const all = await this.installed();
    return all.find((p) => packRef(p) === ref) ?? this.opts.bundled;
  }

  async activate(ref: string): Promise<DataPack> {
    const pack = (await this.installed()).find((p) => packRef(p) === ref);
    if (!pack) throw new PackError(`Pack ${ref} is not installed`);
    await this.opts.store.setActive(ref);
    return pack;
  }

  async resolve(list: ArmyList): Promise<ResolvedArmy> {
    return resolveArmy(list, await this.installed(), await this.getActive());
  }

  /** Stáhne index a vrátí, co je nového. Při selhání sítě vyhodí chybu – volající si ji zobrazí a pokračuje offline. */
  async checkForUpdates(): Promise<UpdateCheck> {
    const index = parseIndex(await this.opts.fetchText(this.opts.indexUrl));
    const have = new Set((await this.installed()).map(packRef));
    const result: UpdateCheck = { available: [], incompatible: [] };
    for (const e of index.packs) {
      if (have.has(packRef(e))) continue;
      (e.schema > this.supported || index.schema > this.supported ? result.incompatible : result.available).push(e);
    }
    return result;
  }

  /** Stáhne balíček z indexu, ověří otisk i obsah a uloží ho. Neaktivuje ho. */
  async install(entry: PackIndexEntry): Promise<DataPack> {
    if (entry.schema > this.supported) throw new PackError("This pack needs a newer version of the app");
    if (entry.bytes > MAX_PACK_CHARS) throw new PackError("Pack is too large");
    const text = await this.opts.fetchText(resolvePackUrl(this.opts.indexUrl, entry.url));
    if (text.length > MAX_PACK_CHARS) throw new PackError("Pack is too large");
    if ((await this.opts.sha256(text)) !== entry.sha256) throw new PackError("Checksum mismatch – download is corrupted or was tampered with");
    const pack = this.parsePack(text);
    if (pack.id !== entry.id || pack.version !== entry.version) throw new PackError("Downloaded pack does not match the index entry");
    if (pack.channel === "custom") throw new PackError("Custom packs can only be imported manually");
    await this.opts.store.put(pack);
    return pack;
  }

  /**
   * Ruční import balíčku (soubor/text od komunity). Označí se jako "custom"; id nesmí začínat "wmr-"
   * (vyhrazeno pro oficiální balíčky), aby se nedal vydávat za oficiální.
   */
  async importPack(text: string): Promise<DataPack> {
    if (text.length > MAX_PACK_CHARS) throw new PackError("Pack is too large");
    const parsed = this.parsePack(text);
    if (parsed.id.startsWith("wmr-")) throw new PackError('Imported pack ids must not start with "wmr-"');
    const pack: DataPack = { ...parsed, channel: "custom" };
    if ((await this.installed()).some((p) => packRef(p) === packRef(pack))) throw new PackError(`Pack ${packRef(pack)} is already installed`);
    await this.opts.store.put(pack);
    return pack;
  }

  /** Odstraní stažený balíček (přibalený nelze). Byl-li aktivní, vrátí se přibalený. */
  async remove(ref: string): Promise<void> {
    if (ref === packRef(this.opts.bundled)) throw new PackError("The bundled pack cannot be removed");
    await this.opts.store.remove(ref);
    if ((await this.opts.store.getActive()) === ref) await this.opts.store.setActive(packRef(this.opts.bundled));
  }

  private parsePack(text: string): DataPack {
    let raw: unknown;
    try {
      raw = JSON.parse(text);
    } catch {
      throw new PackError("Pack is not valid JSON");
    }
    const errors = validatePack(raw);
    if (errors.length) throw new PackError(`Invalid pack: ${errors.slice(0, 3).join("; ")}${errors.length > 3 ? ` (+${errors.length - 3} more)` : ""}`);
    const pack = raw as DataPack;
    if (pack.schema > this.supported) throw new PackError("This pack needs a newer version of the app");
    return pack;
  }
}
