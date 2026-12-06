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

test("every army has exactly one General and positive point costs", () => {
  for (const a of BUNDLED_PACK.armies) {
    assert.equal(a.units.filter((u) => u.type === "general").length, 1, a.id);
    for (const u of a.units) assert.ok(u.points > 0, `${a.id}/${u.id}`);
  }
});

test("units that are added to another unit are add-ons with an attach rule", () => {
  assert.equal(unit("wood-elves", "wardancers").kind, "addon");
  assert.deepEqual(unit("wood-elves", "wardancers").attach?.units, ["glade-guard", "eternal-guard"]);
  assert.deepEqual(unit("lizardmen", "salamander").attach?.units, ["skinks"]);
  assert.deepEqual(unit("witch-hunters", "warhounds").attach?.types, ["infantry"]);
});

test("mount restrictions from the army book", () => {
  assert.deepEqual(unit("bretonnia", "unicorn").attach?.units, ["enchantress"]);
  assert.deepEqual(unit("cathay", "tiger").attach?.units, ["general", "hero"]); // not Sorcerers
  assert.deepEqual(unit("dark-elves", "cauldron-of-blood").attach?.units, ["sorceress"]);
});

test("army-wide limits and requirements", () => {
  const dark = army("dark-elves");
  assert.ok(dark.constraints?.some((c) => c.kind === "requires" && c.unit === "cauldron-of-blood" && c.anyOf.includes("witch-elves")));
  assert.ok(army("skaven").constraints?.some((c) => c.kind === "absoluteMax" && c.unit === "screaming-bell" && c.max === 1));
  assert.ok(army("dwarfs").minCredits?.some((m) => m.unit === "handgunners" && m.countsTowardMinOf === "warriors"));
});

test("Regiments of Renown: 24 units, allies table and exclusions", () => {
  const reg = BUNDLED_PACK.regiments;
  assert.ok(reg);
  assert.equal(reg.units.length, 24);
  const r = (id: string) => reg.units.find((u) => u.id === id)!;
  assert.ok(!r("pirazzos-lost-legion").alliedWith.includes("lizardmen"));
  assert.ok(r("alcatani-fellowship").alliedWith.includes("dogs-of-war"));
  assert.ok(r("the-cursed-company").incompatibleWith.includes("the-witch-hunters"));
  assert.ok(r("the-witch-hunters").incompatibleWith.includes("the-cursed-company")); // symmetric
  assert.equal(r("gotrek-and-felix").kind, "character");
});
