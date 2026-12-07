import type { ArmiesPack, ArmyDefinition, ArmyPatch, GameAids, ItemsDefinition, MagicDefinition, PackSource, RegimentsDefinition, RulesPack, WithdrawalRules } from "./types.ts";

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

/** Použije doplněk na armádu: přidá jednotky (za poslední jednotku stejného druhu), nahradí jednotky, pravidla a kouzla podle id, odebere kouzla a připojí pravidla, předměty, kouzla a omezení. */
export function applyArmyPatch(army: ArmyDefinition, patch: ArmyPatch): ArmyDefinition {
  const ids = new Set(army.units.map((u) => u.id));
  for (const u of patch.replaceUnits ?? []) if (!ids.has(u.id)) throw new Error(`patch ${patch.army}: replaceUnits references unknown unit ${u.id}`);
  const replaced = new Map((patch.replaceUnits ?? []).map((u) => [u.id, u]));
  const units = army.units.map((u) => replaced.get(u.id) ?? u);
  for (const u of patch.units ?? []) {
    let at = -1;
    units.forEach((x, i) => {
      if (x.kind === u.kind) at = i;
    });
    units.splice(at === -1 ? units.length : at + 1, 0, u);
  }
  const join = <T>(a: T[] | undefined, b: T[] | undefined): T[] | undefined => (a || b ? [...(a ?? []), ...(b ?? [])] : undefined);
  const swap = <T extends { id: string }>(list: T[], by: T[] | undefined, what: string): T[] => {
    const m = new Map((by ?? []).map((x) => [x.id, x]));
    for (const id of m.keys()) if (!list.some((x) => x.id === id)) throw new Error(`patch ${patch.army}: ${what} references unknown id ${id}`);
    return list.map((x) => m.get(x.id) ?? x);
  };
  for (const id of patch.removeSpells ?? []) if (!army.spells?.some((x) => x.id === id)) throw new Error(`patch ${patch.army}: removeSpells references unknown spell ${id}`);
  const rules = swap(army.rules, patch.replaceRules, "replaceRules");
  const items = join(army.items, patch.items);
  const kept = army.spells ? swap(army.spells, patch.replaceSpells, "replaceSpells").filter((x) => !patch.removeSpells?.includes(x.id)) : undefined;
  const spells = join(kept, patch.spells);
  const constraints = join(army.constraints, patch.constraints);
  const minCredits = join(army.minCredits, patch.minCredits);
  return {
    ...army,
    units,
    rules: [...rules, ...(patch.rules ?? [])],
    ...(items ? { items } : {}),
    ...(spells ? { spells } : {}),
    ...(constraints ? { constraints } : {}),
    ...(minCredits ? { minCredits } : {}),
  };
}

/** Sestaví balíček pravidel ze zdrojového pack.json a items.json. */
export function buildRulesPack(source: PackSource, items: ItemsDefinition, magic?: MagicDefinition, aids?: GameAids, withdrawal?: WithdrawalRules): RulesPack {
  return { ...header(source), type: "rules", items, ...(magic ? { magic } : {}), ...(aids ? { aids } : {}), ...(withdrawal ? { withdrawal } : {}) };
}

/**
 * Sestaví balíček armád: armády ze základního balíčku (extends) + vlastní armády.
 * Vlastní armáda se stejným id nahradí celou základní armádu; nové id se přidá.
 * Doplňky (patches) upraví armády základního balíčku bez kopírování celé armády.
 * Regiments of Renown, rulesCompat a selection: vlastní nahradí základní, jinak se převezme základní.
 */
export function mergeArmiesPack(source: PackSource, own: ArmyDefinition[], base?: ArmiesPack, regiments?: RegimentsDefinition, patches: ArmyPatch[] = []): ArmiesPack {
  const byId = new Map<string, ArmyDefinition>();
  for (const a of base?.armies ?? []) byId.set(a.id, a);
  for (const p of patches) {
    const a = byId.get(p.army);
    if (!a) throw new Error(`${source.id}: patch for unknown army ${p.army} (patches need extends)`);
    if (own.some((x) => x.id === p.army)) throw new Error(`${source.id}: army ${p.army} is both replaced and patched`);
    byId.set(p.army, applyArmyPatch(a, p));
  }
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
