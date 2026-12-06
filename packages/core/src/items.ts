import type { ArmyDefinition, DataPack, HostCondition, Item, Unit } from "@wmr/data";
import type { ArmyEntry } from "./types.ts";

/** Co z balíčku navíc k armádě potřebují kontroly: Regiments of Renown a obecné magické předměty. DataPack se dá předat přímo. */
export type PackExtras = Pick<DataPack, "regiments" | "items">;

/** Najde předmět: nejdřív armádně specifický, pak obecný. */
export function findItem(def: ArmyDefinition, ctx: PackExtras | undefined, id: string): Item | undefined {
  return def.items?.find((i) => i.id === id) ?? ctx?.items?.items.find((i) => i.id === id);
}

/** Všechny předměty dostupné armádě (armádní + obecné, bez těch, které armáda nesmí). */
export function availableItems(def: ArmyDefinition, ctx: PackExtras | undefined): Item[] {
  const general = (ctx?.items?.items ?? []).filter((i) => !i.excludeArmies?.includes(def.id));
  return [...(def.items ?? []), ...general];
}

/** Obecné předměty (pack-level) platí pro všechny armády a smí být v armádě jen jednou. */
export function isGeneralItem(def: ArmyDefinition, item: Item): boolean {
  return !def.items?.some((i) => i.id === item.id);
}

/** Magický předmět = všechno kromě armádních vylepšení (ta se do limitu "jeden předmět na nositele" nepočítají). */
export function isMagicItem(item: Item): boolean {
  return item.kind !== "upgrade";
}

function baseAttacks(unit: Unit): number {
  const n = parseInt(unit.attacks, 10);
  return Number.isNaN(n) ? NaN : n;
}

/** Útoky při náboji: základní bonus +1, u vozů a monster +2 (pravidla o modifikátorech útoku). */
export function chargeAttacks(unit: Unit): number {
  return baseAttacks(unit) + (unit.type === "chariot" || unit.type === "monster" ? 2 : 1);
}

/** Role postavy pro předměty omezené na roli: základní z typu + role navíc + role získané vylepšením. */
export function hostRoles(def: ArmyDefinition, host: Unit, entry: ArmyEntry): Set<string> {
  const roles = new Set<string>();
  if (host.kind === "character") {
    roles.add(host.type);
    for (const r of host.itemRoles ?? []) roles.add(r);
    for (const id of entry.items ?? []) for (const r of def.items?.find((i) => i.id === id)?.grantsRoles ?? []) roles.add(r);
  }
  return roles;
}

function matches(c: HostCondition, host: Unit, roles: Set<string>): boolean {
  if (c.kind !== undefined && c.kind !== host.kind) return false;
  if (c.types && !c.types.includes(host.type)) return false;
  if (c.roles && !c.roles.some((r) => roles.has(r))) return false;
  if (c.units && !c.units.includes(host.id)) return false;
  if (c.excludeUnits?.includes(host.id)) return false;
  if (c.hits && (host.hits === null || !c.hits.includes(host.hits))) return false;
  if (c.armour && !c.armour.some((a) => (a === null ? host.armour === null || host.armour === 0 : host.armour === a))) return false;
  if (c.attacks && !c.attacks.includes(baseAttacks(host))) return false;
  if (c.chargeAttacksMin !== undefined && !(chargeAttacks(host) >= c.chargeAttacksMin)) return false;
  return true;
}

export interface ItemFit {
  ok: boolean;
  /** Cena předmětu pro tohoto nositele (u předmětů se stupni podle prvního vyhovujícího stupně). */
  points: number;
  /** Stupeň (superior / major / minor), pokud je předmět má. */
  variant?: string;
  /** Proč předmět nelze použít (anglicky, pro ladění; UI překládá podle kódu). */
  reason?: string;
}

/** Smí tento nositel (jednotka nebo postava v záznamu armády) nést předmět a za kolik? */
export function itemFit(def: ArmyDefinition, item: Item, host: Unit, entry: ArmyEntry): ItemFit {
  const cheapest = item.variants ? Math.min(...item.variants.map((v) => v.points)) : (item.points ?? 0);
  const fail = (reason: string): ItemFit => ({ ok: false, points: cheapest, reason });
  if (host.kind !== "troop" && host.kind !== "character") return fail(`${item.name} cannot be carried by ${host.name}`);
  if (item.excludeArmies?.includes(def.id)) return fail(`${item.name} cannot be used by this army`);
  if (host.noItems && isMagicItem(item)) return fail(`${host.name} cannot carry magic items`);
  // Pravidla: magické předměty nesmí mít monstra, válečné stroje ani létající jednotky.
  if (host.kind === "troop" && host.flying && isMagicItem(item)) return fail(`${host.name} is a flying unit and cannot carry magic items`);
  const roles = hostRoles(def, host, entry);
  if (!item.host.some((c) => matches(c, host, roles))) return fail(`${host.name} cannot carry ${item.name}`);
  if (item.variants) {
    const v = item.variants.find((x) => matches(x.requires, host, roles));
    if (!v) return fail(`${host.name} does not qualify for any grade of ${item.name}`);
    return { ok: true, points: v.points, variant: v.label };
  }
  return { ok: true, points: item.points ?? 0 };
}

/** Předměty, které může daný záznam armády nést (pro výběr v UI). */
export function eligibleItems(def: ArmyDefinition, ctx: PackExtras | undefined, entry: ArmyEntry): { item: Item; fit: ItemFit }[] {
  const host = def.units.find((u) => u.id === entry.unit);
  if (!host) return [];
  return availableItems(def, ctx).flatMap((item) => {
    const fit = itemFit(def, item, host, entry);
    return fit.ok ? [{ item, fit }] : [];
  });
}

/** Body za předměty jednoho záznamu. */
export function entryItemPoints(def: ArmyDefinition, ctx: PackExtras | undefined, entry: ArmyEntry): number {
  const host = def.units.find((u) => u.id === entry.unit);
  let sum = 0;
  for (const id of entry.items ?? []) {
    const item = findItem(def, ctx, id);
    if (!item) continue;
    sum += host ? itemFit(def, item, host, entry).points : (item.points ?? 0);
  }
  return sum;
}
