import { BUNDLED_PACK } from "./bundled.generated.ts";
import type { ArmyDefinition, DataPack } from "./types.ts";

export type * from "./types.ts";
export { BUNDLED_PACK };
export { PACK_SCHEMA, ID_RE, VERSION_RE, validatePack, validateArmyDefinition, validateRegiments, validateItems } from "./validate.ts";
export { mergePack } from "./merge.ts";

export function findArmy(pack: DataPack, armyId: string): ArmyDefinition | undefined {
  return pack.armies.find((a) => a.id === armyId);
}
