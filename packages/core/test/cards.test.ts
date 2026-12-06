import { test } from "node:test";
import assert from "node:assert/strict";
import { BUNDLED_PACK, findArmy } from "@wmr/data";
import { armyReference, formatArmour, ruleView, unitCard } from "../src/index.ts";
import type { ArmyList } from "../src/index.ts";

const army = (id: string) => findArmy(BUNDLED_PACK, id)!;
const mk = (armyId: string, entries: ArmyList["entries"], regiments?: string[]): ArmyList => ({
  armyId,
  pack: "wmr-official@2.26",
  size: 1000,
  name: "T",
  entries,
  ...(regiments ? { regiments } : {}),
});

test("armour is shown as in the book, incl. -/5+ and -/6+ for add-ons", () => {
  assert.equal(formatArmour({ armour: 5, armourAlt: undefined }), "5+");
  assert.equal(formatArmour({ armour: null, armourAlt: undefined }), "-");
  assert.equal(formatArmour({ armour: null, armourAlt: 5 }), "-/5+");
  assert.equal(formatArmour({ armour: null, armourAlt: 6 }), "-/6+");
  const wardancers = army("wood-elves").units.find((u) => u.id === "unit-wardancers")!;
  assert.equal(unitCard(wardancers, army("wood-elves").rules).armour, "-/5+");
  const skirmishers = army("empire").units.find((u) => u.id === "unit-skirmishers")!;
  assert.equal(unitCard(skirmishers, army("empire").rules).armour, "-/6+");
});

test("rule labels: number + optional title, printed page", () => {
  assert.equal(ruleView({ id: "a", number: 8, title: "Wyvern", summary: "x", page: 7 }).label, "*8 Wyvern");
  assert.equal(ruleView({ id: "a", number: 8, summary: "x" }).label, "*8");
  assert.equal(ruleView({ id: "a", title: "Army rule", summary: "x", page: 7 }).pageLabel, "p. 7");
  assert.equal(ruleView({ id: "a", title: "Army rule", summary: "x" }).pageLabel, undefined);
});

test("reference lists every used unit once with count, extras and their rules", () => {
  const e = army("empire");
  const ref = armyReference(e, mk("empire", [{ unit: "char-general", extras: ["mount-griffon"] }, { unit: "unit-halberdiers" }, { unit: "unit-halberdiers" }]));
  assert.deepEqual(ref.cards.map((c) => [c.id, c.count]), [["char-general", 1], ["mount-griffon", 1], ["unit-halberdiers", 2]]);
  const griffon = ref.cards[1]!;
  assert.equal(griffon.points, 80);
  assert.ok(griffon.rules.length > 0);
  for (const r of griffon.rules) assert.ok(r.summary.length > 0 && r.pageLabel, r.id);
});

test("reference includes hired regiments with their rules and the regiments army rules", () => {
  const e = army("empire");
  const reg = BUNDLED_PACK.regiments!;
  const ref = armyReference(e, mk("empire", [{ unit: "char-general" }]), reg);
  assert.equal(ref.cards.some((c) => c.regiment), false);
  const hired = armyReference(e, mk("empire", [{ unit: "char-general" }], ["unit-pirazzos-lost-legion"]), reg);
  const pirazzo = hired.cards.find((c) => c.id === "unit-pirazzos-lost-legion")!;
  assert.equal(pirazzo.regiment, true);
  assert.equal(pirazzo.rules[0]!.label, "*1 Pikemen");
  assert.equal(pirazzo.rules[0]!.pageLabel, "p. 85");
  assert.ok(hired.armyRules.some((r) => r.label === "Led by the Hero"));
});

test("unknown ids are skipped instead of throwing", () => {
  const ref = armyReference(army("empire"), mk("empire", [{ unit: "unit-nope" }], ["unit-nope"]), BUNDLED_PACK.regiments);
  assert.deepEqual(ref.cards, []);
});
