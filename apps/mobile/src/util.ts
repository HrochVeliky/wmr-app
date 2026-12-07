import type { ArmiesPack, RulesPack } from "@wmr/data";
import { nowTimestamp, packRef } from "@wmr/core";
import type { ArmyList } from "@wmr/core";

export const SIZES = [1000, 1500, 2000, 3000];

/** Nová armáda připnutá k zadaným balíčkům pravidel a armád, s datem vytvoření. */
export const newList = (rules: RulesPack, armies: ArmiesPack, armyId?: string, size = 1000): ArmyList => ({
  armyId: armyId ?? armies.armies[0]!.id,
  rules: packRef(rules),
  armies: packRef(armies),
  createdAt: nowTimestamp(),
  size,
  name: "New army",
  entries: [],
});

/** "2026-12-07T07:41:55Z" → datum v místním formátu zařízení. */
export const formatDate = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString();
};

export const errText = (e: unknown) => (e instanceof Error ? e.message : String(e));
