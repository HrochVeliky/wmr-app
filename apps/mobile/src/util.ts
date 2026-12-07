import type { DataPack } from "@wmr/data";
import { packRef } from "@wmr/core";
import type { ArmyList } from "@wmr/core";

export const SIZES = [1000, 1500, 2000, 3000];

export const newList = (pack: DataPack, armyId?: string, size = 1000): ArmyList => ({
  armyId: armyId ?? pack.armies[0]!.id,
  pack: packRef(pack),
  size,
  name: "New army",
  entries: [],
});

export const errText = (e: unknown) => (e instanceof Error ? e.message : String(e));
