import { test } from "node:test";
import assert from "node:assert/strict";
import { BUNDLED_ARMIES, BUNDLED_RULES, findArmy } from "@wmr/data";
import { breakPoint, localizePack, packContext } from "../src/index.ts";
import type { ArmyList } from "../src/index.ts";

const ctx = packContext(BUNDLED_RULES, BUNDLED_ARMIES);
const army = (id: string) => findArmy(BUNDLED_ARMIES, id)!;
const mk = (armyId: string, units: string[], regiments?: string[]): ArmyList => ({
  armyId,
  rules: "wmr-rules@2.1.0",
  armies: "wmr-armies@2.26",
  createdAt: "2026-12-07T07:41:55Z",
  size: 2000,
  name: "T",
  entries: units.map((unit) => ({ unit })),
  ...(regiments ? { regiments } : {}),
});
const times = (id: string, n: number) => Array.from({ length: n }, () => id);

test("break point: half of the units rounded up, characters do not count", () => {
  const list = mk("empire", ["char-general", "char-hero", "char-wizard", ...times("unit-halberdiers", 4), ...times("unit-crossbowmen", 3)]);
  assert.deepEqual({ ...breakPoint(army("empire"), list, ctx), rule: undefined }, { units: 7, breakPoint: 4, rule: undefined });
  const even = mk("empire", ["char-general", ...times("unit-halberdiers", 8)]);
  assert.equal(breakPoint(army("empire"), even, ctx)!.breakPoint, 4);
  assert.equal(breakPoint(army("empire"), mk("empire", ["char-general"]), ctx)!.breakPoint, 0);
  // jízdní zvíře postavy nic nemění
  const mounted = { ...mk("empire", ["char-general", "unit-halberdiers"]), entries: [{ unit: "char-general", extras: ["mount-griffon"] }, { unit: "unit-halberdiers" }] };
  assert.equal(breakPoint(army("empire"), mounted, ctx)!.units, 1);
});

test("break point: hired Regiments of Renown count as units", () => {
  const ror = ctx.regiments!.units.find((r) => r.kind === "troop")!;
  const bp = breakPoint(army("empire"), mk("empire", ["char-general", ...times("unit-halberdiers", 4)], [ror.id]), ctx)!;
  assert.equal(bp.units, 5);
  assert.equal(bp.breakPoint, 3);
});

test("break point: army exceptions (Bretonnia knights only, Nippon +1, Goblin Pump Wagon)", () => {
  const bret = breakPoint(army("bretonnia"), mk("bretonnia", ["char-general", "unit-knights", "unit-knights", "unit-grail-knights", ...times("unit-peasants", 6)]), ctx)!;
  assert.equal(bret.units, 3);
  assert.equal(bret.breakPoint, 2);
  assert.equal(bret.armyRule?.id, "feudal-society");
  const units16 = army("nippon").units.find((u) => u.kind === "troop")!.id;
  const nip = breakPoint(army("nippon"), mk("nippon", ["char-general", ...times(units16, 16)]), ctx)!;
  assert.deepEqual([nip.units, nip.breakPoint], [16, 9]);
  const gob = breakPoint(army("goblins"), mk("goblins", ["char-general", "unit-pump-wagon", ...times("unit-goblins", 4)]), ctx)!;
  assert.deepEqual([gob.units, gob.breakPoint], [4, 2]);
});

test("break point: older rules packs without the rule give undefined; rule text is translated", () => {
  const { withdrawal: _w, ...old } = ctx;
  assert.equal(breakPoint(army("empire"), mk("empire", ["unit-halberdiers"]), old), undefined);
  const cs = packContext(localizePack(BUNDLED_RULES, "cs") as typeof BUNDLED_RULES, BUNDLED_ARMIES);
  assert.equal(breakPoint(army("empire"), mk("empire", ["unit-halberdiers"]), cs)!.rule.title, "Bod zlomu");
});
