import type { ArmyDefinition, RegimentsDefinition, RegimentUnit, SpecialRule, Unit } from "@wmr/data";
import type { ArmyList } from "./types.ts";

/**
 * Podklady pro rychlý náhled během hry: statistiky vybraných jednotek a jejich speciální pravidla.
 * Čistě datová vrstva (žádné UI) – appka na webu i v mobilu jen vykresluje to, co vrátí.
 */

export interface RuleView {
  id: string;
  /** Číslo ze sloupce Special (bez hvězdičky); chybí u armádních pravidel. */
  number?: number;
  title?: string;
  /** Hotový text k zobrazení: "*8 Wyvern", "*8" (pravidlo bez názvu), "Led by the Hero". */
  label: string;
  /** Shrnutí vlastními slovy. */
  summary: string;
  /** Tištěné číslo strany v knize. */
  page?: number;
  /** Hotový text strany: "p. 7". */
  pageLabel?: string;
}

export interface UnitCard {
  id: string;
  name: string;
  kind: Unit["kind"];
  type: string;
  /** Kolikrát je jednotka v armádě. */
  count: number;
  points: number;
  attacks: string;
  hits: string;
  /** "5+", "-" (bez zbroje), "-/5+" (stojan přidaný k jednotce: bez zbroje / se zbrojí 5+). */
  armour: string;
  command: string;
  unitSize: string;
  rules: RuleView[];
  /** true u najatého Regiment of Renown. */
  regiment?: boolean;
}

export interface ArmyReference {
  cards: UnitCard[];
  /** Pravidla celé armády (bez čísla), a u najatých Regiments i jejich armádní pravidla. */
  armyRules: RuleView[];
}

/** "5+" / "-"; u hodnot "0" z knihy (žádná zbroj) i null vrací "-". */
function armourValue(n: number | null | undefined): string {
  return n === null || n === undefined || n === 0 ? "-" : `${n}+`;
}

/** Zbroj tak, jak se tiskne v knize: "5+", "-", nebo "-/5+" u stojanů, které se přidávají k jiné jednotce. */
export function formatArmour(unit: Pick<Unit, "armour" | "armourAlt">): string {
  if (unit.armourAlt === undefined) return armourValue(unit.armour);
  return `${armourValue(unit.armour)}/${armourValue(unit.armourAlt)}`;
}

export function ruleView(rule: SpecialRule): RuleView {
  const label = rule.number !== undefined ? (rule.title ? `*${rule.number} ${rule.title}` : `*${rule.number}`) : (rule.title ?? "");
  return {
    id: rule.id,
    ...(rule.number !== undefined ? { number: rule.number } : {}),
    ...(rule.title !== undefined ? { title: rule.title } : {}),
    label,
    summary: rule.summary,
    ...(rule.page !== undefined ? { page: rule.page, pageLabel: `p. ${rule.page}` } : {}),
  };
}

export function unitCard(unit: Unit, rules: SpecialRule[], count = 1): UnitCard {
  const byId = new Map(rules.map((r) => [r.id, r]));
  return {
    id: unit.id,
    name: unit.name,
    kind: unit.kind,
    type: unit.type,
    count,
    points: unit.points,
    attacks: unit.attacks,
    hits: unit.hits === null ? "-" : String(unit.hits),
    armour: formatArmour(unit),
    command: unit.command === null ? "-" : String(unit.command),
    unitSize: unit.unitSize,
    rules: (unit.rules ?? []).flatMap((id) => {
      const r = byId.get(id);
      return r ? [ruleView(r)] : [];
    }),
  };
}

/**
 * Náhled všech jednotek, které jsou v armádě (včetně nosičů, přídavků a najatých Regiments), bez duplicit,
 * v pořadí, v jakém se poprvé objevily.
 */
export function armyReference(def: ArmyDefinition, list: ArmyList, regimentsDef?: RegimentsDefinition): ArmyReference {
  const units = new Map(def.units.map((u) => [u.id, u]));
  const counts = new Map<string, number>();
  const order: string[] = [];
  const bump = (id: string) => {
    if (!counts.has(id)) order.push(id);
    counts.set(id, (counts.get(id) ?? 0) + 1);
  };
  for (const e of list.entries) {
    bump(e.unit);
    for (const x of e.extras ?? []) bump(x);
  }
  const cards: UnitCard[] = order.flatMap((id) => {
    const u = units.get(id);
    return u ? [unitCard(u, def.rules, counts.get(id))] : [];
  });

  const hired: RegimentUnit[] = (list.regiments ?? []).flatMap((id) => {
    const r = regimentsDef?.units.find((x) => x.id === id);
    return r ? [r] : [];
  });
  for (const r of hired) cards.push({ ...unitCard(r, regimentsDef!.rules), regiment: true });

  const armyRules = def.rules.filter((r) => r.number === undefined).map(ruleView);
  if (hired.length && regimentsDef) armyRules.push(...regimentsDef.rules.filter((r) => r.number === undefined).map(ruleView));
  return { cards, armyRules };
}
