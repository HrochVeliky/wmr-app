import { BUNDLED_ARMIES, BUNDLED_RULES } from "./bundled.generated.ts";
import type { ArmiesPack, ArmyDefinition } from "./types.ts";

export type * from "./types.ts";
export { BUNDLED_ARMIES, BUNDLED_RULES };
export { PACK_SCHEMA, ID_RE, VERSION_RE, validatePack, validatePackPair, validateArmyDefinition, emblemErrors, validateRegiments, validateItems, validateMagic, validateAids } from "./validate.ts";
export { applyArmyPatch, buildRulesPack, mergeArmiesPack, orderArmies } from "./merge.ts";
export {
  BASE_LANGUAGE,
  LANGUAGE_RE,
  translatableTexts,
  validateTranslation,
  translationCoverage,
  packLanguages,
  packLanguageNames,
  withRulesTranslations,
  withArmiesTranslations,
} from "./translations.ts";

export function findArmy(pack: ArmiesPack, armyId: string): ArmyDefinition | undefined {
  return pack.armies.find((a) => a.id === armyId);
}
