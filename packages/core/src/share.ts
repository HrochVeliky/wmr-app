import type { ArmyEntry, ArmyList } from "./types.ts";

/**
 * Textový sdílecí kód armády – krátký, čitelný, vejde se do zprávy nebo QR kódu.
 *
 *   WMR2:<armyId>:<rulesId>@<rulesVersion>:<armiesId>@<armiesVersion>:<size>:<created>:<name>:<entries>
 *   created = datum a čas vytvoření v UTC, kompaktně: 20261207T074155Z
 *   entries = unit[+extra|+item…][*count] nebo @regiment (najatý Regiment of Renown), oddělené čárkou; předměty mají id item-…
 *
 * Příklad: WMR2:empire:wmr-rules@2.1.0:wmr-armies@2.26:1000:20261207T074155Z:Moje%20armada:char-general+mount-griffon,unit-halberdiers*2,@unit-birdmen-of-catrazza
 *
 * Kód nese odkazy na přesné balíčky pravidel a armád, takže příjemce ví, jaká data se použila
 * (a appka mu může nabídnout stažení, pokud je nemá).
 *
 * Starší kódy WMR1 (jeden společný balíček, bez data) se dál načítají, viz decodeArmy.
 */
export const SHARE_PREFIX = "WMR2";
export const LEGACY_SHARE_PREFIX = "WMR1";

/** Balíček pravidel, ze kterého pocházely obecné předměty ve starém společném balíčku (WMR1). */
export const LEGACY_RULES_REF = "wmr-rules@2.1.0";

const PACK_REF_RE = /^[a-z0-9-]+@[A-Za-z0-9][A-Za-z0-9.+-]*$/;
const ID_RE = /^[a-z0-9-]+$/;
const STAMP_RE = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/;
const ISO_RE = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})Z$/;

/** Aktuální čas ve formátu ArmyList.createdAt (ISO 8601 UTC, bez milisekund). */
export function nowTimestamp(date: Date = new Date()): string {
  return date.toISOString().replace(/\.\d{3}Z$/, "Z");
}

/** Je text platný čas ve formátu ArmyList.createdAt? */
export function isTimestamp(value: string): boolean {
  const m = ISO_RE.exec(value);
  if (!m) return false;
  const d = new Date(value);
  return !Number.isNaN(d.getTime()) && nowTimestamp(d) === value;
}

function toStamp(iso: string): string {
  if (!isTimestamp(iso)) throw new ShareCodeError(`Invalid timestamp "${iso}"`);
  return iso.replace(/[-:]/g, "");
}

function fromStamp(stamp: string): string {
  const m = STAMP_RE.exec(stamp);
  const iso = m ? `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}Z` : "";
  if (!m || !isTimestamp(iso)) throw new ShareCodeError("Invalid creation date");
  return iso;
}

/**
 * Starý společný balíček (WMR1) → nový balíček armád. Oficiální balíčky se přejmenovaly
 * (wmr-official → wmr-armies, wmr-experimental → wmr-armies-experimental) a verze zůstala;
 * vlastní (custom) balíček si nechá své id i verzi.
 */
export function legacyArmiesRef(pack: string): string {
  const at = pack.indexOf("@");
  const id = pack.slice(0, at);
  const version = pack.slice(at + 1);
  const renamed: Record<string, string> = { "wmr-official": "wmr-armies", "wmr-experimental": "wmr-armies-experimental" };
  return `${renamed[id] ?? id}@${version}`;
}

export function encodeArmy(list: ArmyList): string {
  // Stejné záznamy sloučíme do jednoho s počtem.
  const grouped = new Map<string, number>();
  for (const e of list.entries) {
    const key = [e.unit, ...(e.extras ?? []), ...(e.items ?? [])].join("+");
    grouped.set(key, (grouped.get(key) ?? 0) + 1);
  }
  const tokens = [...grouped].map(([k, n]) => (n > 1 ? `${k}*${n}` : k));
  for (const r of list.regiments ?? []) tokens.push(`@${r}`);
  return [SHARE_PREFIX, list.armyId, list.rules, list.armies, String(list.size), toStamp(list.createdAt), encodeURIComponent(list.name), tokens.join(",")].join(":");
}

export class ShareCodeError extends Error {}

export interface DecodeOptions {
  /**
   * Datum vytvoření pro staré kódy WMR1, které ho nenesou. Výchozí je aktuální čas
   * (u převodu starých uložených armád to je okamžik převodu).
   */
  legacyCreatedAt?: string;
}

function decodeEntries(entriesStr: string): { entries: ArmyEntry[]; regiments: string[] } {
  const entries: ArmyEntry[] = [];
  const regiments: string[] = [];
  for (const token of entriesStr.split(",").filter(Boolean)) {
    if (token.startsWith("@")) {
      const id = token.slice(1);
      if (!ID_RE.test(id)) throw new ShareCodeError(`Invalid regiment id in "${token}"`);
      regiments.push(id);
      continue;
    }
    const [ids, countStr] = token.split("*") as [string, string | undefined];
    const count = countStr === undefined ? 1 : Number(countStr);
    if (!Number.isInteger(count) || count < 1 || count > 99) throw new ShareCodeError(`Invalid count in "${token}"`);
    const [unit, ...rest] = ids.split("+") as [string, ...string[]];
    if (!ID_RE.test(unit) || rest.some((x) => !ID_RE.test(x))) throw new ShareCodeError(`Invalid unit id in "${token}"`);
    const extras = rest.filter((x) => !x.startsWith("item-"));
    const items = rest.filter((x) => x.startsWith("item-"));
    for (let i = 0; i < count; i++) entries.push({ unit, ...(extras.length ? { extras: [...extras] } : {}), ...(items.length ? { items: [...items] } : {}) });
  }
  return { entries, regiments };
}

function parseSize(sizeStr: string): number {
  const size = Number(sizeStr);
  if (!Number.isInteger(size) || size <= 0) throw new ShareCodeError("Invalid army size");
  return size;
}

function parseName(nameEnc: string): string {
  try {
    return decodeURIComponent(nameEnc);
  } catch {
    throw new ShareCodeError("Invalid army name");
  }
}

/** Načte kód WMR2, nebo starší WMR1 (ten se převede na nové balíčky, viz legacyArmiesRef a LEGACY_RULES_REF). */
export function decodeArmy(code: string, opts: DecodeOptions = {}): ArmyList {
  const parts = code.trim().split(":");
  let armyId: string, rules: string, armies: string, sizeStr: string, createdAt: string, nameEnc: string, entriesStr: string;
  if (parts[0] === SHARE_PREFIX && parts.length === 8) {
    let stamp: string;
    [, armyId, rules, armies, sizeStr, stamp, nameEnc, entriesStr] = parts as [string, string, string, string, string, string, string, string];
    if (!PACK_REF_RE.test(rules)) throw new ShareCodeError("Invalid rules pack reference");
    if (!PACK_REF_RE.test(armies)) throw new ShareCodeError("Invalid armies pack reference");
    createdAt = fromStamp(stamp);
  } else if (parts[0] === LEGACY_SHARE_PREFIX && parts.length === 6) {
    let pack: string;
    [, armyId, pack, sizeStr, nameEnc, entriesStr] = parts as [string, string, string, string, string, string];
    if (!PACK_REF_RE.test(pack)) throw new ShareCodeError("Invalid data pack reference");
    rules = LEGACY_RULES_REF;
    armies = legacyArmiesRef(pack);
    createdAt = opts.legacyCreatedAt ?? nowTimestamp();
    if (!isTimestamp(createdAt)) throw new ShareCodeError("Invalid creation date");
  } else {
    throw new ShareCodeError("Not a WMR share code");
  }
  if (!ID_RE.test(armyId)) throw new ShareCodeError("Invalid army id");
  const size = parseSize(sizeStr);
  const name = parseName(nameEnc);
  const { entries, regiments } = decodeEntries(entriesStr);
  const list: ArmyList = { armyId, rules, armies, createdAt, size, name, entries };
  return regiments.length ? { ...list, regiments } : list;
}
