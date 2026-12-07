import type { ArmyDefinition } from "@wmr/data";
import type { PackExtras } from "./items.ts";
import type { ArmyList, Issue, IssueCode } from "./types.ts";
import { armyTiers, countUnits, validateArmy } from "./validate.ts";

/** Chyby, které znamenají, že další kus jednotky už se do armády nevejde (bez ohledu na body). */
const LIMIT_CODES: ReadonlySet<IssueCode> = new Set(["ABOVE_MAX", "ABSOLUTE_MAX", "COMBINED_MAX", "GENERAL_COUNT"]);
const limitKey = (i: Issue) => `${i.code}:${i.unitId ?? ""}`;

export interface UnitAllowance {
  /** Kolik kusů jednotky armáda má. */
  count: number;
  /** Minimum pro velikost armády (null = bez minima nebo se minima ignorují). */
  min: number | null;
  /** Maximum pro velikost armády (null = bez omezení). */
  max: number | null;
  /** Smí se přidat další kus? Body se nekontrolují: překročení bodů hlásí validateArmy. */
  canAdd: boolean;
  /** Proč další kus nejde přidat (kód chyby, kterou by přidání způsobilo). */
  blockedBy?: IssueCode;
}

/**
 * Počet, min/max a možnost přidat další kus jednotky (pro výběr jednotek v UI).
 * "Nejde přidat" znamená, že přidání by způsobilo novou chybu limitu (max, absolutní max, společné max, počet generálů).
 */
export function unitAllowance(def: ArmyDefinition, list: ArmyList, unitId: string, ctx?: PackExtras): UnitAllowance {
  const unit = def.units.find((u) => u.id === unitId);
  const { tiers, ignoreMinimums } = armyTiers(list.size, ctx?.selection?.tierPoints);
  const count = countUnits(def, list).get(unitId) ?? 0;
  const generals = ctx?.selection?.generals ?? 1;
  const isGeneral = unit?.type === "general";
  const min = isGeneral ? generals : unit?.min != null && !ignoreMinimums ? unit.min * tiers : null;
  const max = isGeneral ? generals : unit?.max != null ? unit.max * tiers : null;

  // Limit, který přidáním nově vznikne nebo se zhorší (už překročené maximum se dál zvyšuje).
  const before = new Map(validateArmy(def, list, ctx).filter((i) => LIMIT_CODES.has(i.code)).map((i) => [limitKey(i), i.actual ?? 0]));
  const after = validateArmy(def, { ...list, entries: [...list.entries, { unit: unitId }] }, ctx);
  const fresh = after.find((i) => LIMIT_CODES.has(i.code) && (i.actual ?? 0) > (before.get(limitKey(i)) ?? -1));
  return { count, min, max, canAdd: !fresh, ...(fresh ? { blockedBy: fresh.code } : {}) };
}
