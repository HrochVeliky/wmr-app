import type { ArmiesPack, RulesPack } from "@wmr/data";
import { nowTimestamp, packRef } from "@wmr/core";
import type { ArmyList } from "@wmr/core";

export const SIZES = [1000, 1500, 2000, 3000];

/** Nová armáda připnutá k zadaným balíčkům pravidel a armád, s datem vytvoření. */
export const newList = (rules: RulesPack, armies: ArmiesPack, armyId?: string | null, size = 1000): ArmyList => ({
  armyId: armyId ?? armies.armies[0]!.id,
  rules: packRef(rules),
  armies: packRef(armies),
  createdAt: nowTimestamp(),
  size,
  name: "New army",
  entries: [],
});

export const errText = (e: unknown) => (e instanceof Error ? e.message : String(e));

/** Seznam armád podle nastavení: pořadí z balíčku (= kniha armád), nebo abecedně v jazyce názvů. */
export function sortArmies<A extends { name: string }>(armies: readonly A[], order: "book" | "alpha", locale: string): A[] {
  if (order === "book") return [...armies];
  return [...armies].sort((a, b) => a.name.localeCompare(b.name, locale));
}
