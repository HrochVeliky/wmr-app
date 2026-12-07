import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { BUNDLED_ARMIES, applyArmyPatch, findArmy, validatePack } from "../src/index.ts";
import type { ArmiesPack, ArmyDefinition, PackIndex } from "../src/index.ts";

// hotový experimentální balíček přesně tak, jak se publikuje
const dir = mkdtempSync(join(tmpdir(), "wmr-exp-"));
execFileSync("node", [join(import.meta.dirname, "..", "scripts", "build.ts"), "--publish", dir], { stdio: "pipe" });
const index = JSON.parse(readFileSync(join(dir, "index.json"), "utf8")) as PackIndex;
const entry = index.packs.find((p) => p.id === "wmr-armies-experimental")!;
const exp = JSON.parse(readFileSync(join(dir, entry.url), "utf8")) as ArmiesPack;
const army = (id: string) => findArmy(exp, id)!;
const unitIds = (a: ArmyDefinition) => a.units.map((u) => u.id);

test("experimental pack = official armies + experimental units, then new armies", () => {
  assert.deepEqual(validatePack(exp), []);
  assert.equal(exp.channel, "experimental");
  const official = BUNDLED_ARMIES.armies.map((a) => a.id);
  assert.deepEqual(exp.armies.map((a) => a.id), [...official, "kingdoms-of-ind", "weihnachtsmann"]);
  assert.deepEqual(exp.rulesCompat, BUNDLED_ARMIES.rulesCompat);
  assert.ok(exp.regiments);
});

test("no official unit, item or rule id disappears (share codes stay valid)", () => {
  for (const off of BUNDLED_ARMIES.armies) {
    const a = army(off.id);
    for (const u of off.units) assert.ok(unitIds(a).includes(u.id), `${off.id}/${u.id}`);
    for (const it of off.items ?? []) assert.ok(a.items?.some((x) => x.id === it.id), `${off.id}/${it.id}`);
    for (const r of off.rules) assert.ok(a.rules.some((x) => x.id === r.id), `${off.id}/${r.id}`);
  }
});

test("patches add the experimental units to official armies", () => {
  for (const [a, ids] of [
    ["empire", ["unit-greatswords", "unit-foot-knights", "unit-demigryph-knights", "unit-huntsmen", "unit-outriders", "char-warrior-priest"]],
    ["bretonnia", ["unit-foot-knights"]],
    ["dwarfs", ["unit-clansmen", "unit-longbeards", "unit-hammerers"]],
    ["high-elves", ["unit-seaguard", "unit-swordmasters", "unit-phoenix-guard", "unit-dragon-princes"]],
    ["kislev", ["unit-urugan-cannons"]],
    ["dark-elves", ["unit-executioners", "unit-black-guard", "unit-cold-one-chariots"]],
    ["beastmen", ["unit-pestigors", "unit-cygor"]],
    ["orcs", ["unit-boar-chariots"]],
    ["vampire-counts", ["unit-blood-knights", "unit-varghulf"]],
    ["skaven", ["unit-weapon-team", "unit-hellpit-abomination"]],
    ["tomb-kings", ["unit-ushabti", "unit-tomb-guard"]],
  ] as const)
    for (const id of ids) assert.ok(unitIds(army(a)).includes(id), `${a}/${id}`);
  // nová jednotka stojí za poslední jednotkou stejného druhu
  const emp = unitIds(army("empire"));
  assert.ok(emp.indexOf("char-warrior-priest") > emp.indexOf("char-wizard"));
  assert.ok(emp.indexOf("unit-outriders") < emp.indexOf("char-general"));
  // nahrazené jednotky, kouzla
  assert.ok(army("empire").units.find((u) => u.id === "unit-skirmishers")!.attach!.excludeUnits!.includes("unit-greatswords"));
  assert.equal(army("skaven").units.find((u) => u.id === "unit-jezzails")!.points, 60);
  assert.ok(army("skaven").items!.some((i) => i.id === "item-verminlord"));
  const tk = army("tomb-kings").spells!.map((s) => s.id);
  assert.ok(tk.includes("spell-eternal-servitude") && !tk.includes("spell-raise-dead"));
  assert.equal(army("tomb-kings").spells!.find((s) => s.id === "spell-doom-and-despair")!.range, 30);
  // oficiální balíček zůstal beze změny
  assert.ok(!unitIds(findArmy(BUNDLED_ARMIES, "empire")!).includes("unit-greatswords"));
});

test("Czech texts: official ones are kept, experimental ones added, removed spells dropped", () => {
  const cs = exp.translations?.cs?.armies;
  assert.ok(cs);
  assert.equal(cs["empire"]?.units?.["char-wizard"]?.name, "Čaroděj");
  assert.equal(cs["empire"]?.units?.["unit-greatswords"]?.name, "Velkomečníci");
  assert.ok(cs["tomb-kings"]?.spells?.["spell-eternal-servitude"]);
  assert.ok(!cs["tomb-kings"]?.spells?.["spell-raise-dead"]);
  assert.equal(cs["kingdoms-of-ind"]?.name, "Království Indu");
});

test("applyArmyPatch rejects references to unknown ids", () => {
  const emp = findArmy(BUNDLED_ARMIES, "empire")!;
  assert.throws(() => applyArmyPatch(emp, { army: "empire", replaceUnits: [{ ...emp.units[0]!, id: "unit-nope" }] }), /unknown unit/);
  assert.throws(() => applyArmyPatch(emp, { army: "empire", removeSpells: ["spell-nope"] }), /unknown spell/);
  assert.throws(() => applyArmyPatch(emp, { army: "empire", replaceRules: [{ id: "nope", summary: "x" }] }), /unknown id/);
});
