import type { ArmiesPack, ArmyDefinition, GameAids, ItemsDefinition, MagicDefinition, PackSource, RegimentsDefinition, RulesPack } from "./types.ts";

const header = (source: PackSource) => ({
  schema: source.schema,
  type: source.type,
  id: source.id,
  name: source.name,
  channel: source.channel,
  version: source.version,
  ...(source.source ? { source: source.source } : {}),
});

/** Seřadí armády podle `order` (pořadí v knize); armády mimo seznam zůstanou za nimi v původním pořadí. */
export function orderArmies(armies: ArmyDefinition[], order: string[] | undefined): ArmyDefinition[] {
  if (!order?.length) return armies;
  const rank = new Map(order.map((id, i) => [id, i]));
  return armies
    .map((a, i) => ({ a, k: rank.get(a.id) ?? order.length + i }))
    .sort((x, y) => x.k - y.k)
    .map((x) => x.a);
}

/** Sestaví balíček pravidel ze zdrojového pack.json a items.json. */
export function buildRulesPack(source: PackSource, items: ItemsDefinition, magic?: MagicDefinition, aids?: GameAids): RulesPack {
  return { ...header(source), type: "rules", items, ...(magic ? { magic } : {}), ...(aids ? { aids } : {}) };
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
    armies: orderArmies([...byId.values()], source.order),
    ...(reg ? { regiments: reg } : {}),
  };
}
