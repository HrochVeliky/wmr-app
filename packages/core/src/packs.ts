import { PACK_SCHEMA, validatePack } from "@wmr/data";
import type { ArmiesPack, ArmyDefinition, DataPack, PackIndex, PackIndexEntry, PackType, RulesPack } from "@wmr/data";
import type { ArmyList } from "./types.ts";

/**
 * Správa datových balíčků: stažení, ověření, uložení, přepínání. Balíčky jsou dvou typů (rules a armies);
 * od každého typu je vždy aktivní právě jeden.
 * Žádné I/O není natvrdo – úložiště, síť i hashování se vkládají zvenku,
 * takže totéž běží v telefonu i v testech.
 */

export class PackError extends Error {}

/** Horní meze proti zneužití / omylem obřím souborům. */
export const MAX_PACK_CHARS = 5_000_000;
export const MAX_INDEX_CHARS = 200_000;

export const PACK_TYPES: readonly PackType[] = ["rules", "armies"];

export const packRef = (p: { id: string; version: string }): string => `${p.id}@${p.version}`;

export function parsePackRef(ref: string): { id: string; version: string } | null {
  const m = /^([a-z0-9-]+)@([A-Za-z0-9][A-Za-z0-9.+-]*)$/.exec(ref);
  return m ? { id: m[1]!, version: m[2]! } : null;
}

/** Hlásí se balíček armád ke kompatibilitě s tímto balíčkem pravidel? */
export function isCompatible(rules: RulesPack, armies: ArmiesPack): boolean {
  return armies.rulesCompat.id === rules.id && armies.rulesCompat.versions.includes(rules.version);
}

/** Je to balíček, kterému tahle verze appky rozumí (typ rules/armies)? Starší uložené balíčky typ nemají. */
const isTypedPack = (p: unknown): p is DataPack => {
  const t = (p as { type?: unknown } | null)?.type;
  return t === "rules" || t === "armies";
};

/** Úložiště nainstalovaných (stažených nebo importovaných) balíčků. Přibalené balíčky se sem neukládají. */
export interface PackStore {
  list(): Promise<DataPack[]>;
  put(pack: DataPack): Promise<void>;
  remove(ref: string): Promise<void>;
  getActive(type: PackType): Promise<string | null>;
  setActive(type: PackType, ref: string): Promise<void>;
}

export interface PackManagerOptions {
  /** Balíčky dodané s aplikací (aspoň jeden rules a jeden armies); fungují offline a nejdou odstranit. */
  bundled: { rules: RulesPack; armies: ArmiesPack };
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

/** Aktivní dvojice balíčků. */
export interface ActivePacks {
  rules: RulesPack;
  armies: ArmiesPack;
}

export interface ResolvedArmy {
  rules: RulesPack;
  armies: ArmiesPack;
  def: ArmyDefinition | undefined;
  /** true = použily se přesně oba balíčky, ke kterým je armáda připnutá. */
  exact: boolean;
  rulesExact: boolean;
  armiesExact: boolean;
  /** Balíčky, ke kterým je armáda připnutá. */
  wanted: { rules: string; armies: string };
  /** Hlásí se použitý balíček armád ke kompatibilitě s použitým balíčkem pravidel? */
  compatible: boolean;
}

/** Ke kterým balíčkům armáda patří: připnuté, jinak aktivní (pro každý typ zvlášť). Čistá funkce – použitelná i v UI. */
export function resolveArmy(list: ArmyList, installed: DataPack[], active: ActivePacks): ResolvedArmy {
  const rulesPinned = installed.find((p): p is RulesPack => p.type === "rules" && packRef(p) === list.rules);
  const armiesPinned = installed.find((p): p is ArmiesPack => p.type === "armies" && packRef(p) === list.armies);
  const rules = rulesPinned ?? active.rules;
  const armies = armiesPinned ?? active.armies;
  return {
    rules,
    armies,
    def: armies.armies.find((a) => a.id === list.armyId),
    exact: rulesPinned !== undefined && armiesPinned !== undefined,
    rulesExact: rulesPinned !== undefined,
    armiesExact: armiesPinned !== undefined,
    wanted: { rules: list.rules, armies: list.armies },
    compatible: isCompatible(rules, armies),
  };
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
      (p.type === "rules" || p.type === "armies") &&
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
      (p.armies === undefined || Array.isArray(p.armies));
    if (!ok) continue; // nesrozumitelný záznam přeskočíme, zbytek indexu zůstane použitelný
    const entry = { ...p } as PackIndexEntry;
    // jazyky jsou jen informativní: nesrozumitelné pole zahodíme (= jen angličtina), záznam zůstane
    if (!Array.isArray(entry.languages) || !entry.languages.every((l) => typeof l === "string")) delete entry.languages;
    if (typeof entry.languageNames !== "object" || entry.languageNames === null || Array.isArray(entry.languageNames)) delete entry.languageNames;
    packs.push(entry);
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

  private get bundledRefs(): Set<string> {
    return new Set([packRef(this.opts.bundled.rules), packRef(this.opts.bundled.armies)]);
  }

  /** Přibalené + nainstalované balíčky (přibalené první), volitelně jen jednoho typu. Balíčky starého formátu (bez typu) se vynechají. */
  async installed(type?: PackType): Promise<DataPack[]> {
    const out: DataPack[] = [this.opts.bundled.rules, this.opts.bundled.armies];
    const seen = new Set(out.map(packRef));
    for (const p of await this.opts.store.list()) {
      if (!isTypedPack(p)) continue;
      const r = packRef(p);
      if (!seen.has(r)) {
        seen.add(r);
        out.push(p);
      }
    }
    return type ? out.filter((p) => p.type === type) : out;
  }

  /** Aktivní balíček pravidel a armád; když zvolený zmizel (smazán), spadne na přibalený. */
  async getActive(): Promise<ActivePacks> {
    const all = await this.installed();
    const rulesRef = await this.opts.store.getActive("rules");
    const armiesRef = await this.opts.store.getActive("armies");
    return {
      rules: all.find((p): p is RulesPack => p.type === "rules" && packRef(p) === rulesRef) ?? this.opts.bundled.rules,
      armies: all.find((p): p is ArmiesPack => p.type === "armies" && packRef(p) === armiesRef) ?? this.opts.bundled.armies,
    };
  }

  /** Zapne balíček pro jeho typ (druhý typ se nemění). */
  async activate(ref: string): Promise<DataPack> {
    const pack = (await this.installed()).find((p) => packRef(p) === ref);
    if (!pack) throw new PackError(`Pack ${ref} is not installed`);
    await this.opts.store.setActive(pack.type, ref);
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
    if (pack.id !== entry.id || pack.version !== entry.version || pack.type !== entry.type) throw new PackError("Downloaded pack does not match the index entry");
    if (pack.channel === "custom") throw new PackError("Custom packs can only be imported manually");
    await this.opts.store.put(pack);
    return pack;
  }

  /**
   * Ruční import balíčku pravidel nebo armád (soubor/text od komunity). Označí se jako "custom"; id nesmí začínat "wmr-"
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

  /** Odstraní stažený balíček (přibalené nelze). Byl-li aktivní, vrátí se přibalený téhož typu. */
  async remove(ref: string): Promise<void> {
    if (this.bundledRefs.has(ref)) throw new PackError("A bundled pack cannot be removed");
    const pack = (await this.installed()).find((p) => packRef(p) === ref);
    await this.opts.store.remove(ref);
    if (pack && (await this.opts.store.getActive(pack.type)) === ref) await this.opts.store.setActive(pack.type, packRef(this.opts.bundled[pack.type]));
  }

  private parsePack(text: string): DataPack {
    let raw: unknown;
    try {
      raw = JSON.parse(text);
    } catch {
      throw new PackError("Pack is not valid JSON");
    }
    const schema = (raw as { schema?: unknown } | null)?.schema;
    if (typeof schema === "number" && schema > this.supported) throw new PackError("This pack needs a newer version of the app");
    const errors = validatePack(raw);
    if (errors.length) throw new PackError(`Invalid pack: ${errors.slice(0, 3).join("; ")}${errors.length > 3 ? ` (+${errors.length - 3} more)` : ""}`);
    return raw as DataPack;
  }
}
