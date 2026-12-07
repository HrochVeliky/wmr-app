import { test } from "node:test";
import assert from "node:assert/strict";
import { BUNDLED_ARMIES, findArmy } from "@wmr/data";
import { armyRoster, unitIcon } from "../src/index.ts";
import type { ArmyList } from "../src/index.ts";

const army = (id: string) => findArmy(BUNDLED_ARMIES, id)!;
const unit = (armyId: string, id: string) => army(armyId).units.find((u) => u.id === id)!;
const mk = (armyId: string, entries: ArmyList["entries"]): ArmyList => ({
  armyId,
  rules: "wmr-rules@2.1.0",
  armies: "wmr-armies@2.26",
  createdAt: "2026-12-07T07:41:55Z",
  size: 1000,
  name: "T",
  entries,
});

test("unit icon comes from the type and shooting attacks", () => {
  assert.equal(unitIcon({ type: "infantry", attacks: "3" }), "infantry");
  assert.equal(unitIcon({ type: "infantry", attacks: "3/1" }), "shootingInfantry");
  assert.equal(unitIcon({ type: "cavalry", attacks: "4" }), "cavalry");
  assert.equal(unitIcon({ type: "cavalry", attacks: "3/1" }), "shootingCavalry");
  assert.equal(unitIcon({ type: "monster", attacks: "6/2" }), "monster");
  assert.equal(unitIcon({ type: "chariot", attacks: "3/1" }), "chariot");
  assert.equal(unitIcon({ type: "chariot-mount", attacks: "+1" }), "chariot");
  assert.equal(unitIcon({ type: "monstrous-mount", attacks: "+3" }), "monster");
  assert.equal(unitIcon({ type: "special-mount", attacks: "+1" }), "mount");
  assert.equal(unitIcon({ type: "special-bonus", attacks: "-" }), "upgrade");
  for (const t of ["machine", "artillery", "general", "hero", "wizard"] as const) assert.equal(unitIcon({ type: t, attacks: "1" }), t);
});

test("every bundled unit gets a specific icon (only Grail Reliquae is an upgrade)", () => {
  const upgrades = BUNDLED_ARMIES.armies.flatMap((a) => a.units.filter((u) => unitIcon(u) === "upgrade").map((u) => u.name));
  assert.deepEqual([...new Set(upgrades)], ["Grail Reliquae"]);
});

test("flying mounts carry the flying flag", () => {
  for (const [a, id] of [["empire", "mount-griffon"], ["high-elves", "mount-dragon"], ["bretonnia", "mount-pegasus"], ["araby", "mount-flying-carpet"]] as const) {
    assert.equal(unit(a, id).flying, true, `${a} ${id}`);
  }
  assert.notEqual(unit("kislev", "mount-bear").flying, true);
});

test("roster marks a character on a flying mount as flying, per copy", () => {
  const r = armyRoster(army("empire"), mk("empire", [{ unit: "char-general" }, { unit: "char-hero", extras: ["mount-griffon"] }, { unit: "char-hero" }]));
  const hero = r.find((x) => x.card.id === "char-hero")!;
  assert.equal(hero.card.icon, "hero");
  assert.equal(hero.card.flying, false);
  assert.equal(hero.flying, true);
  assert.deepEqual(hero.copies.map((c) => c.flying), [true, false]);
  assert.equal(r.find((x) => x.card.id === "char-general")!.flying, false);
});
