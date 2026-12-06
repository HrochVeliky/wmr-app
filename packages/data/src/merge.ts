import type { ArmyDefinition, DataPack, ItemsDefinition, PackSource, RegimentsDefinition } from "./types.ts";

/**
 * Sestaví balíček: armády ze základního balíčku (extends) + vlastní armády.
 * Vlastní armáda se stejným id nahradí celou základní armádu; nové id se přidá.
 * Regiments of Renown a obecné magické předměty: vlastní definice nahradí základní, jinak se převezme základní.
 */
export function mergePack(source: PackSource, own: ArmyDefinition[], base?: DataPack, regiments?: RegimentsDefinition, items?: ItemsDefinition): DataPack {
  const byId = new Map<string, ArmyDefinition>();
  for (const a of base?.armies ?? []) byId.set(a.id, a);
  for (const a of own) byId.set(a.id, a);
  const reg = regiments ?? base?.regiments;
  const itm = items ?? base?.items;
  return {
    schema: source.schema,
    id: source.id,
    name: source.name,
    channel: source.channel,
    version: source.version,
    armies: [...byId.values()],
    ...(reg ? { regiments: reg } : {}),
    ...(itm ? { items: itm } : {}),
  };
}
