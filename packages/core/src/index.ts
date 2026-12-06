export type * from "./types.ts";
export { validateArmy, armyPoints, entryPoints, armyTiers, canAttach, countUnits, effectiveCountsAs } from "./validate.ts";
export { armyReference, unitCard, ruleView, formatArmour } from "./cards.ts";
export type { ArmyReference, UnitCard, RuleView } from "./cards.ts";
export { encodeArmy, decodeArmy, ShareCodeError, SHARE_PREFIX } from "./share.ts";
export { PackManager, PackError, packRef, parsePackRef, parseIndex, resolveArmy, resolvePackUrl } from "./packs.ts";
export type { PackStore, PackManagerOptions, UpdateCheck, ResolvedArmy } from "./packs.ts";
