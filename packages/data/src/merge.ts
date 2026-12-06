import type { ArmyDefinition, DataPack, PackSource } from "./types.ts";

/**
 * Sestaví balíček: armády ze základního balíčku (extends) + vlastní armády.
 * Vlastní armáda se stejným id nahradí celou základní armádu; nové id se přidá.
 */
export function mergePack(source: PackSource, own: ArmyDefinition[], base?: DataPack): DataPack {
  const byId = new Map<string, ArmyDefinition>();
  for (const a of base?.armies ?? []) byId.set(a.id, a);
  for (const a of own) byId.set(a.id, a);
  return {
    schema: source.schema,
    id: source.id,
    name: source.name,
    channel: source.channel,
    version: source.version,
    armies: [...byId.values()],
  };
}
