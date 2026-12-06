import { test } from "node:test";
import assert from "node:assert/strict";
import { BUNDLED_PACK, findArmy, validatePack } from "../src/index.ts";

const army = (id: string) => {
  const a = findArmy(BUNDLED_PACK, id);
  assert.ok(a, `army ${id} exists`);
  return a;
};
const unit = (armyId: string, unitId: string) => {
  const u = army(armyId).units.find((x) => x.id === unitId);
  assert.ok(u, `${armyId}/${unitId} exists`);
  return u;
};

test("all 25 armies are present and the pack validates", () => {
  assert.equal(BUNDLED_PACK.armies.length, 25);
  assert.deepEqual(validatePack(BUNDLED_PACK), []);
});

test("every army has exactly one General, non-negative costs and prefixed ids", () => {
  const prefixes: Record<string, string[]> = { troop: ["unit-"], character: ["char-"], mount: ["mount-"], addon: ["unit-", "mount-"] };
  for (const a of BUNDLED_PACK.armies) {
    assert.equal(a.units.filter((u) => u.type === "general").length, 1, a.id);
    for (const u of a.units) {
      assert.ok(u.points >= 0, `${a.id}/${u.id}`);
      assert.ok(prefixes[u.kind]!.some((p) => u.id.startsWith(p)), `${a.id}/${u.id} has a wrong id prefix`);
    }
  }
  assert.equal(unit("albion", "unit-fenbeast").points, 0); // optional memory aid for the player
});

test("units that are added to another unit are add-ons with an attach rule", () => {
  assert.equal(unit("wood-elves", "unit-wardancers").kind, "addon");
  assert.deepEqual(unit("wood-elves", "unit-wardancers").attach?.units, ["unit-glade-guard", "unit-eternal-guard"]);
  assert.deepEqual(unit("lizardmen", "unit-salamander").attach?.units, ["unit-skinks"]);
  assert.deepEqual(unit("witch-hunters", "unit-warhounds").attach?.types, ["infantry"]);
});

test("add-ons with a second armour value (printed as -/5+ or -/6+)", () => {
  assert.equal(unit("wood-elves", "unit-wardancers").armour, null);
  assert.equal(unit("wood-elves", "unit-wardancers").armourAlt, 5);
  assert.equal(unit("empire", "unit-skirmishers").armourAlt, 6);
  assert.equal(unit("witch-hunters", "unit-warhounds").armourAlt, 6);
});

test("mount restrictions come from the special rules in the army book", () => {
  assert.deepEqual(unit("bretonnia", "mount-unicorn").attach?.units, ["char-enchantress"]);
  assert.deepEqual(unit("cathay", "mount-tiger").attach?.units, ["char-general", "char-hero"]); // not Sorcerers
  assert.deepEqual(unit("dark-elves", "mount-cauldron-of-blood").attach?.units, ["char-sorceress"]);
});

test("army-wide limits and requirements", () => {
  const dark = army("dark-elves");
  assert.ok(dark.constraints?.some((c) => c.kind === "requires" && c.unit === "mount-cauldron-of-blood" && c.anyOf.includes("unit-witch-elves")));
  assert.ok(army("skaven").constraints?.some((c) => c.kind === "absoluteMax" && c.unit === "unit-screaming-bell" && c.max === 1));
  assert.ok(army("dwarfs").minCredits?.some((m) => m.unit === "unit-handgunners" && m.countsTowardMinOf === "unit-warriors"));
  assert.ok(army("chaos-dwarfs").constraints?.some((c) => c.kind === "combinedMax" && c.units.includes("unit-earthshaker-cannon") && c.units.includes("unit-death-rocket")));
  assert.ok(army("dwarfs").constraints?.some((c) => c.kind === "absoluteMax" && c.unit === "mount-oathstone" && c.max === 1)); // "One Hero in the army"
  assert.ok(army("nippon").constraints?.some((c) => c.kind === "absoluteMax" && c.unit === "mount-shrine" && c.max === 1)); // "only a single Shrine"
  assert.ok(army("cathay").minCredits?.some((m) => m.unit === "unit-handguns" && m.perThousand === null));
});

test("special rules carry a printed page, a number from the Special column and an optional title", () => {
  const e = army("empire");
  assert.equal(e.source.page, 7); // printed page of the Army Selector (PDF page - 1)
  const withNumber = e.rules.filter((r) => r.number !== undefined);
  assert.ok(withNumber.length > 0);
  for (const a of BUNDLED_PACK.armies) for (const r of a.rules) assert.ok(r.summary.length > 0, `${a.id}/${r.id}`);
  // every rule referenced by a unit exists
  for (const a of BUNDLED_PACK.armies) {
    const ids = new Set(a.rules.map((r) => r.id));
    for (const u of a.units) for (const r of u.rules ?? []) assert.ok(ids.has(r), `${a.id}/${u.id} -> ${r}`);
  }
});

test("Regiments of Renown: 24 units, allies table and exclusions", () => {
  const reg = BUNDLED_PACK.regiments;
  assert.ok(reg);
  assert.equal(reg.units.length, 24);
  const r = (id: string) => reg.units.find((u) => u.id === id)!;
  assert.ok(!r("unit-pirazzos-lost-legion").alliedWith.includes("lizardmen"));
  assert.ok(r("unit-alcatani-fellowship").alliedWith.includes("dogs-of-war"));
  assert.ok(r("unit-the-cursed-company").incompatibleWith.includes("char-the-witch-hunters"));
  assert.ok(r("char-the-witch-hunters").incompatibleWith.includes("unit-the-cursed-company")); // symmetric
  assert.equal(r("char-gotrek-and-felix").kind, "character");
  // as printed: Gotrek and Felix exclude four regiments; those four also exclude the Dwarfs unit in a Dogs of War army
  assert.deepEqual(r("char-gotrek-and-felix").incompatibleWith.sort(), ["char-asarnil-the-dragonlord", "unit-mengils-manflyers", "unit-oglah-khans-wolfboyz", "unit-rugluds-armoured-orcs"]);
  assert.deepEqual(r("unit-mengils-manflyers").incompatibleArmyUnits, [{ army: "dogs-of-war", unit: "unit-dwarfs" }]);
  assert.ok(r("char-asarnil-the-dragonlord").countsAs.some((c) => c.rule === "highestLimited" && c.category === "monstrousMountTerror"));
  // 600 cells of the Allies Table were checked against the printed page: 441 "+" and 159 "/"
  const plus = reg.units.reduce((s, u) => s + u.alliedWith.length, 0);
  assert.equal(plus, 441);
});
