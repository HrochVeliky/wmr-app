import type { ArmiesPack, ArmyDefinition, ItemsDefinition, PackSource, RegimentsDefinition, RulesPack } from "./types.ts";

const header = (source: PackSource) => ({
  schema: source.schema,
  type: source.type,
  id: source.id,
  name: source.name,
  channel: source.channel,
  version: source.version,
  ...(source.source ? { source: source.source } : {}),
});

/** Sestaví balíček pravidel ze zdrojového pack.json a items.json. */
export function buildRulesPack(source: PackSource, items: ItemsDefinition): RulesPack {
  return { ...header(source), type: "rules", items };
}

/**
 * Sestaví balíček armád: armády ze základního balíčku (extends) + vlastní armády.
 * Vlastní armáda se stejným id nahradí celou základní armádu; nové id se přidá.
 * Regiments of Renown, rulesCompat a selection: vlastní nahradí základní, jinak se převezme základní.
 */
export function mergeArmiesPack(source: PackSource, own: ArmyDefinition[], base?: ArmiesPack, regiments?: RegimentsDefinition): ArmiesPack {
  const byId = new Map<string, ArmyDefinition>();
  for (const a of base?.armies ?? []) byId.set(a.id, a);
  for (const a of own) byId.set(a.id, a);
  const reg = regiments ?? base?.regiments;
  const rulesCompat = source.rulesCompat ?? base?.rulesCompat;
  const selection = source.selection ?? base?.selection;
  if (!rulesCompat || !selection) throw new Error(`${source.id}: armies pack needs rulesCompat and selection (own or from extends)`);
  return {
    ...header(source),
    ...(!source.source && base?.source ? { source: base.source } : {}),
    type: "armies",
    rulesCompat,
    selection,
    armies: [...byId.values()],
    ...(reg ? { regiments: reg } : {}),
  };
}
