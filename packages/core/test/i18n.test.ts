import { test } from "node:test";
import assert from "node:assert/strict";
import { BUNDLED_ARMIES, BUNDLED_RULES, findArmy, withArmiesTranslations, withRulesTranslations } from "@wmr/data";
import { armyReference, localizePack, packContext, packLanguages, resolveLanguage, validateArmy } from "../src/index.ts";
import type { ArmyList } from "../src/index.ts";

const { translations: _a, ...ARMIES } = BUNDLED_ARMIES;
const { translations: _r, ...RULES } = BUNDLED_RULES;

// Jen testovací překlad (texty s prefixem), skutečné překlady obsahu zatím nejsou.
const armies = withArmiesTranslations(ARMIES, [
  {
    language: "cs",
    languageName: "Čeština",
    armies: {
      empire: { name: "[cs] Empire", units: { "unit-halberdiers": { name: "[cs] Halberdiers" } }, rules: { r1: { title: "[cs] title" } } },
      dwarfs: { items: { "item-anvil": { name: "[cs] Anvil" } } },
    },
    regiments: { units: { "unit-pirazzos-lost-legion": { name: "[cs] Lost Legion" } } },
  },
]);
const rules = withRulesTranslations(RULES, [{ language: "cs", languageName: "Čeština", items: { "item-battle-banner": { name: "[cs] Battle Banner" } } }]);

test("English and unknown languages return the same pack", () => {
  assert.equal(localizePack(armies, "en"), armies);
  assert.equal(localizePack(armies, "de"), armies);
  assert.equal(localizePack(armies, undefined), armies);
  assert.equal(localizePack(ARMIES, "cs"), ARMIES);
  assert.equal(resolveLanguage(armies, "de"), "en");
  assert.equal(resolveLanguage(armies, "cs"), "cs");
  assert.deepEqual(packLanguages(rules), ["en", "cs"]);
});

test("translated texts replace English, missing ones fall back, ids and numbers stay", () => {
  const cs = localizePack(armies, "cs");
  const empire = findArmy(cs, "empire")!;
  const enEmpire = findArmy(ARMIES, "empire")!;
  assert.equal(empire.name, "[cs] Empire");
  assert.equal(empire.units[0]!.name, "[cs] Halberdiers");
  assert.equal(empire.units[1]!.name, enEmpire.units[1]!.name);
  const r1 = empire.rules.find((r) => r.id === "r1")!;
  assert.equal(r1.title, "[cs] title");
  assert.equal(r1.summary, enEmpire.rules.find((r) => r.id === "r1")!.summary);
  assert.equal(findArmy(cs, "dwarfs")!.items!.find((i) => i.id === "item-anvil")!.name, "[cs] Anvil");
  assert.equal(cs.regiments!.units.find((u) => u.id === "unit-pirazzos-lost-legion")!.name, "[cs] Lost Legion");
  // mimo texty je balíček stejný
  const strip = (p: typeof ARMIES) => JSON.stringify(p, (k, v) => (["name", "title", "summary", "notes", "countsAsText", "translations"].includes(k) ? undefined : v));
  assert.equal(strip(cs), strip(ARMIES));
  assert.equal(cs.type, "armies");
  // vstup se nemění
  assert.equal(findArmy(armies, "empire")!.name, "Empire");
  const csRules = localizePack(rules, "cs");
  assert.equal(csRules.type, "rules");
  assert.equal(csRules.items.items.find((i) => i.id === "item-battle-banner")!.name, "[cs] Battle Banner");
});

test("a saved army works the same in every language (it stores only ids)", () => {
  const list: ArmyList = {
    armyId: "empire",
    rules: "wmr-rules@2.1.0",
    armies: "wmr-armies@2.26",
    createdAt: "2026-12-07T07:41:55Z",
    size: 1000,
    name: "My army",
    entries: [{ unit: "char-general" }, { unit: "unit-halberdiers", items: ["item-battle-banner"] }, { unit: "unit-halberdiers" }],
  };
  const en = findArmy(armies, "empire")!;
  const cs = findArmy(localizePack(armies, "cs"), "empire")!;
  const enCtx = packContext(rules, armies);
  const csCtx = packContext(localizePack(rules, "cs"), localizePack(armies, "cs"));
  const codes = (r: ReturnType<typeof validateArmy>) => JSON.stringify(r.map((i) => [i.code, i.unitId, i.entry]));
  assert.equal(codes(validateArmy(en, list, enCtx)), codes(validateArmy(cs, list, csCtx)));
  const ref = armyReference(cs, list, csCtx);
  assert.ok(JSON.stringify(ref).includes("[cs] Halberdiers"));
  assert.ok(JSON.stringify(ref).includes("[cs] Battle Banner"));
});

test("bundled Czech: names switch, ids stay", () => {
  const cs = localizePack(BUNDLED_ARMIES, "cs");
  assert.equal(findArmy(cs, "empire")!.name, "Císařství");
  assert.equal(findArmy(BUNDLED_ARMIES, "empire")!.name, "Empire");
  assert.deepEqual(findArmy(cs, "empire")!.units.map((u) => u.id), findArmy(BUNDLED_ARMIES, "empire")!.units.map((u) => u.id));
});

test("bundled Czech: spells and general magic rules are translated, numbers stay", () => {
  const cs = localizePack(BUNDLED_ARMIES, "cs");
  const en = findArmy(BUNDLED_ARMIES, "empire")!.spells!;
  const tr = findArmy(cs, "empire")!.spells!;
  assert.equal(tr.find((s) => s.id === "spell-ball-of-flame")!.name, "Ohnivá koule");
  assert.deepEqual(tr.map((s) => [s.id, s.cast, s.range, s.page]), en.map((s) => [s.id, s.cast, s.range, s.page]));
  const rules = localizePack(BUNDLED_RULES, "cs");
  assert.equal(rules.magic!.rules.find((r) => r.id === "casting-roll")!.title, "Hod na seslání");
  assert.equal(rules.magic!.source.page, BUNDLED_RULES.magic!.source.page);
});
