import { test } from "node:test";
import assert from "node:assert/strict";
import {
  BUNDLED_ARMIES,
  BUNDLED_RULES,
  packLanguageNames,
  packLanguages,
  translatableTexts,
  translationCoverage,
  validatePack,
  validateTranslation,
  withArmiesTranslations,
  withRulesTranslations,
} from "../src/index.ts";
import type { ArmiesTranslation, RulesTranslation } from "../src/index.ts";

// Jen testovací překlad (texty s prefixem), skutečné překlady obsahu zatím nejsou.
const armiesCs: ArmiesTranslation = {
  language: "cs",
  languageName: "Čeština",
  name: "[cs] Armies",
  armies: {
    empire: {
      name: "[cs] Empire",
      units: { "unit-halberdiers": { name: "[cs] Halberdiers" } },
      rules: { r1: { summary: "[cs] r1" } },
    },
    dwarfs: { items: { "item-anvil": { name: "[cs] Anvil" } } },
  },
  regiments: { units: { "unit-pirazzos-lost-legion": { name: "[cs] Lost Legion" } }, rules: { "for-hire": { summary: "[cs] for hire" } } },
};
const rulesCs: RulesTranslation = { language: "cs", languageName: "Čeština", items: { "item-battle-banner": { name: "[cs] Battle Banner" } } };

test("translatable texts follow the shape of the translation files", () => {
  const t = translatableTexts(BUNDLED_ARMIES);
  assert.equal(t.get("armies.empire.units.unit-halberdiers.name"), "Halberdiers");
  assert.ok(t.has("armies.empire.rules.r1.summary"));
  assert.ok(t.has("regiments.units.unit-pirazzos-lost-legion.countsAsText"));
  assert.ok(translatableTexts(BUNDLED_RULES).has("items.item-battle-banner.summary"));
});

test("a valid translation passes and is part of the pack", () => {
  assert.deepEqual(validateTranslation(armiesCs, BUNDLED_ARMIES), []);
  assert.deepEqual(validateTranslation(rulesCs, BUNDLED_RULES), []);
  const armies = withArmiesTranslations(BUNDLED_ARMIES, [armiesCs]);
  const rules = withRulesTranslations(BUNDLED_RULES, [rulesCs]);
  assert.deepEqual(validatePack(armies), []);
  assert.deepEqual(validatePack(rules), []);
  assert.deepEqual(packLanguages(armies), ["en", "cs"]);
  assert.deepEqual(packLanguageNames(rules), { en: "English", cs: "Čeština" });
  assert.deepEqual(packLanguages(BUNDLED_ARMIES), ["en"]);
  const c = translationCoverage(armies, "cs");
  assert.equal(c.translated, 7);
  assert.equal(c.total, translatableTexts(BUNDLED_ARMIES).size);
});

test("unknown ids, fields, empty texts and bad language codes are rejected", () => {
  const bad = (t: object) => validateTranslation({ ...armiesCs, ...t }, BUNDLED_ARMIES);
  assert.ok(bad({ armies: { nope: { name: "x" } } }).some((m) => m.includes("armies.nope.name")));
  assert.ok(bad({ armies: { empire: { units: { "unit-nope": { name: "x" } } } } }).some((m) => m.includes("unit-nope")));
  assert.ok(bad({ armies: { empire: { units: { "unit-halberdiers": { attacks: "9" } } } } }).some((m) => m.includes("attacks")));
  assert.ok(bad({ armies: { empire: { name: " " } } }).some((m) => m.includes("empty text")));
  assert.ok(bad({ armies: { empire: { name: 5 } } }).some((m) => m.includes("must be a text")));
  assert.ok(bad({ language: "en" }).some((m) => m.includes("base language")));
  assert.ok(bad({ language: "Czech" }).some((m) => m.includes("language must be")));
  assert.ok(bad({ languageName: "" }).some((m) => m.includes("languageName")));
  assert.ok(validateTranslation(armiesCs, BUNDLED_ARMIES, "de").some((m) => m.includes("does not match")));
  // překlad armád nepatří do balíčku pravidel
  assert.ok(validateTranslation(armiesCs, BUNDLED_RULES).length > 0);
  assert.ok(validatePack({ ...BUNDLED_ARMIES, translations: { cs: { ...armiesCs, armies: { nope: { name: "x" } } } } }).length > 0);
  assert.ok(validatePack({ ...BUNDLED_ARMIES, translations: [] }).length > 0);
  for (const garbage of [null, 1, "x", [], { language: "cs", languageName: "C", armies: [1] }]) assert.ok(validateTranslation(garbage, BUNDLED_ARMIES).length > 0);
});

test("extends keeps translations of armies the pack does not replace", () => {
  const base = withArmiesTranslations(BUNDLED_ARMIES, [armiesCs]);
  const empire = base.armies.find((a) => a.id === "empire")!;
  const child = withArmiesTranslations(
    { ...base, id: "x", translations: undefined, armies: base.armies },
    [{ language: "de", languageName: "Deutsch", armies: { dwarfs: { name: "[de] Zwerge" } } }],
    base,
    [empire.id],
    false,
  );
  assert.deepEqual(packLanguages(child), ["en", "cs", "de"]);
  assert.equal(child.translations?.cs?.armies?.empire, undefined); // přepsaná armáda: starý překlad nepřevzít
  assert.ok(child.translations?.cs?.armies?.dwarfs);
  assert.ok(child.translations?.cs?.regiments);
  assert.equal(child.translations?.cs?.name, undefined); // jméno balíčku je vlastní
  assert.ok(!("translations" in withArmiesTranslations(BUNDLED_ARMIES, [])));
});
