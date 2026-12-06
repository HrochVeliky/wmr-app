import { test } from "node:test";
import assert from "node:assert/strict";
import { BUNDLED_PACK, findArmy } from "@wmr/data";
import { validateArmy, armyPoints, decodeArmy, encodeArmy, ShareCodeError } from "../src/index.ts";
import type { ArmyList, ArmyEntry } from "../src/index.ts";

const empire = findArmy(BUNDLED_PACK, "empire")!;

const list = (size: number, entries: ArmyEntry[]): ArmyList => ({
  armyId: "empire",
  pack: "wmr-official@2.26",
  size,
  name: "Test",
  entries,
});
const rep = (unit: string, n: number): ArmyEntry[] => Array.from({ length: n }, () => ({ unit }));
const codes = (l: ArmyList) => validateArmy(empire, l).map((i) => i.code);

// General 125 + 2 Halberdiers 90 + 2 Crossbowmen 110 + 3 Knights 330 + Wizard 45 = 700
const base1000 = (): ArmyEntry[] => [
  { unit: "general" },
  ...rep("halberdiers", 2),
  ...rep("crossbowmen", 2),
  ...rep("knights", 3),
  { unit: "wizard" },
];

test("data: Empire is loaded", () => {
  assert.ok(empire);
  assert.equal(empire.units.length, 15);
});

test("valid 1000 point army", () => {
  const l = list(1000, base1000());
  assert.equal(armyPoints(empire, l), 700);
  assert.deepEqual(validateArmy(empire, l), []);
});

test("over points limit", () => {
  const l = list(1000, [...base1000(), ...rep("knights", 3)]); // 700 + 330 = 1030
  assert.deepEqual(codes(l), ["OVER_POINTS"]);
});

test("missing minimum of Halberdiers", () => {
  const l = list(1000, [{ unit: "general" }, { unit: "halberdiers" }, ...rep("crossbowmen", 2)]);
  assert.deepEqual(codes(l), ["BELOW_MIN"]);
});

test("minimums scale with each full 1000 points", () => {
  // 2000 pt army needs 4 Halberdiers and 4 Crossbowmen
  const l = list(2000, [{ unit: "general" }, ...rep("halberdiers", 3), ...rep("crossbowmen", 4)]);
  const issues = validateArmy(empire, l);
  assert.equal(issues.length, 1);
  assert.equal(issues[0]!.unitId, "halberdiers");
  assert.equal(issues[0]!.required, 4);
});

test("1500 points uses the 1000 point limits", () => {
  const l = list(1500, [{ unit: "general" }, ...rep("halberdiers", 2), ...rep("crossbowmen", 2)]);
  assert.deepEqual(validateArmy(empire, l), []);
  const tooMany = list(1500, [...l.entries, ...rep("pistoliers", 5)]); // max 4 per 1000
  assert.ok(codes(tooMany).includes("ABOVE_MAX"));
});

test("below 1000 points ignores minimums", () => {
  const l = list(500, [{ unit: "general" }, { unit: "knights" }]);
  assert.deepEqual(validateArmy(empire, l), []);
});

test("exactly one General", () => {
  assert.ok(codes(list(1000, rep("halberdiers", 2))).includes("GENERAL_COUNT"));
  const two = list(2000, [{ unit: "general" }, { unit: "general" }, ...rep("halberdiers", 4), ...rep("crossbowmen", 4)]);
  assert.ok(codes(two).includes("GENERAL_COUNT"));
});

test("Handgunners count toward the Crossbowmen minimum (one per 1000)", () => {
  const l = list(1000, [{ unit: "general" }, ...rep("halberdiers", 2), { unit: "crossbowmen" }, { unit: "handgunners" }]);
  assert.deepEqual(validateArmy(empire, l), []);
  // two Handgunners and no Crossbowmen: only one credit per 1000
  const l2 = list(1000, [{ unit: "general" }, ...rep("halberdiers", 2), ...rep("handgunners", 2)]);
  assert.deepEqual(codes(l2), ["BELOW_MIN"]);
});

test("Skirmishers: allowed on infantry, not on Flagellants or cavalry", () => {
  const ok = list(1000, [{ unit: "general" }, { unit: "halberdiers", extras: ["skirmishers"] }, { unit: "halberdiers" }, ...rep("crossbowmen", 2)]);
  assert.deepEqual(validateArmy(empire, ok), []);
  assert.equal(armyPoints(empire, ok), 125 + 45 + 20 + 45 + 110);

  const onFlag = list(1000, [...ok.entries, { unit: "flagellants", extras: ["skirmishers"] }]);
  assert.ok(codes(onFlag).includes("EXTRA_NOT_ALLOWED"));
  const onKnights = list(1000, [...ok.entries, { unit: "knights", extras: ["skirmishers"] }]);
  assert.ok(codes(onKnights).includes("EXTRA_NOT_ALLOWED"));
});

test("Griffon on a character, but not on troops; one mount per character", () => {
  const base = [{ unit: "halberdiers" }, { unit: "halberdiers" }, ...rep("crossbowmen", 2)];
  assert.deepEqual(validateArmy(empire, list(1000, [{ unit: "general", extras: ["griffon"] }, ...base])), []);
  assert.ok(codes(list(1000, [{ unit: "general" }, { unit: "knights", extras: ["griffon"] }, ...base])).includes("EXTRA_NOT_ALLOWED"));
  assert.ok(codes(list(1000, [{ unit: "general", extras: ["griffon", "war-altar"] }, ...base])).includes("EXTRA_DUPLICATE_KIND"));
});

test("War Altar needs Flagellants and a Wizard", () => {
  const base = [{ unit: "general" }, { unit: "halberdiers" }, { unit: "halberdiers" }, ...rep("crossbowmen", 2)];
  const without = list(1000, [...base, { unit: "wizard", extras: ["war-altar"] }]);
  assert.ok(codes(without).includes("REQUIRES"));
  const withFlag = list(1000, [...base, { unit: "flagellants" }, { unit: "wizard", extras: ["war-altar"] }]);
  assert.deepEqual(validateArmy(empire, withFlag), []);
  const onGeneral = list(1000, [{ unit: "general", extras: ["war-altar"] }, ...base.slice(1), { unit: "flagellants" }]);
  assert.ok(codes(onGeneral).includes("EXTRA_NOT_ALLOWED"));
});

test("unknown unit is reported", () => {
  assert.ok(codes(list(1000, [...base1000(), { unit: "dragon" }])).includes("UNKNOWN_UNIT"));
});

test("share code round-trips", () => {
  const l = list(2000, [
    { unit: "general", extras: ["griffon"] },
    { unit: "halberdiers", extras: ["skirmishers"] },
    ...rep("halberdiers", 3),
    ...rep("crossbowmen", 4),
    { unit: "wizard" },
  ]);
  l.name = "Můj Reikland: 1. verze";
  const code = encodeArmy(l);
  assert.ok(code.startsWith("WMR1:empire:wmr-official@2.26:2000:"));
  assert.ok(!code.slice(5).includes(" "));
  const back = decodeArmy(code);
  assert.equal(back.name, l.name);
  assert.equal(back.size, 2000);
  // pořadí se po sloučení stejných záznamů může změnit, obsah ne
  const sort = (e: ArmyEntry[]) => e.map((x) => [x.unit, ...(x.extras ?? [])].join("+")).sort();
  assert.deepEqual(sort(back.entries), sort(l.entries));
});

test("share code: bad input is rejected", () => {
  assert.throws(() => decodeArmy("hello"), ShareCodeError);
  assert.throws(() => decodeArmy("WMR1:empire:wmr-official@2.26:abc:x:knights"), ShareCodeError);
  assert.throws(() => decodeArmy("WMR1:empire:wmr-official@2.26:1000:x:knights*0"), ShareCodeError);
  assert.throws(() => decodeArmy("WMR1:empire:wmr-official@2.26:1000:x:Knights<script>"), ShareCodeError);
});
