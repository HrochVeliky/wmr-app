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

// Testy formátu běží nad balíčky bez přibalených překladů, aby nezávisely na jejich obsahu.
const { translations: _a, ...ARMIES } = BUNDLED_ARMIES;
const { translations: _r, ...RULES } = BUNDLED_RULES;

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
  const t = translatableTexts(ARMIES);
  assert.equal(t.get("armies.empire.units.unit-halberdiers.name"), "Halberdiers");
  assert.ok(t.has("armies.empire.rules.r1.summary"));
  assert.ok(t.has("regiments.units.unit-pirazzos-lost-legion.countsAsText"));
  assert.ok(translatableTexts(RULES).has("items.item-battle-banner.summary"));
  assert.equal(t.get("armies.empire.spells.spell-ball-of-flame.name"), "Ball of Flame");
  assert.ok(translatableTexts(RULES).has("magic.rules.casting-roll.summary"));
});

test("spells and general magic rules can be translated and unknown ids are refused", () => {
  const armies: ArmiesTranslation = { language: "cs", languageName: "Čeština", armies: { empire: { spells: { "spell-teleport": { name: "[cs] Teleport" } } } } };
  const rules: RulesTranslation = { language: "cs", languageName: "Čeština", magic: { rules: { "casting-roll": { title: "[cs] roll" } } } };
  assert.deepEqual(validateTranslation(armies, ARMIES), []);
  assert.deepEqual(validateTranslation(rules, RULES), []);
  const bad: ArmiesTranslation = { language: "cs", languageName: "Čeština", armies: { empire: { spells: { "spell-nope": { name: "x" } } } } };
  assert.match(validateTranslation(bad, ARMIES).join(), /spell-nope/);
});

test("bundled Czech covers every spell and every general magic rule", () => {
  for (const a of BUNDLED_ARMIES.armies)
    for (const s of a.spells ?? []) {
      const t = BUNDLED_ARMIES.translations?.cs?.armies?.[a.id]?.spells?.[s.id];
      assert.ok(t?.name && t.summary, `${a.id}/${s.id} has Czech`);
    }
  for (const r of BUNDLED_RULES.magic!.rules) assert.ok(BUNDLED_RULES.translations?.cs?.magic?.rules?.[r.id]?.summary, `magic ${r.id} has Czech`);
});

test("a valid translation passes and is part of the pack", () => {
  assert.deepEqual(validateTranslation(armiesCs, ARMIES), []);
  assert.deepEqual(validateTranslation(rulesCs, RULES), []);
  const armies = withArmiesTranslations(ARMIES, [armiesCs]);
  const rules = withRulesTranslations(RULES, [rulesCs]);
  assert.deepEqual(validatePack(armies), []);
  assert.deepEqual(validatePack(rules), []);
  assert.deepEqual(packLanguages(armies), ["en", "cs"]);
  assert.deepEqual(packLanguageNames(rules), { en: "English", cs: "Čeština" });
  assert.deepEqual(packLanguages(ARMIES), ["en"]);
  const c = translationCoverage(armies, "cs");
  assert.equal(c.translated, 7);
  assert.equal(c.total, translatableTexts(ARMIES).size);
});

test("unknown ids, fields, empty texts and bad language codes are rejected", () => {
  const bad = (t: object) => validateTranslation({ ...armiesCs, ...t }, ARMIES);
  assert.ok(bad({ armies: { nope: { name: "x" } } }).some((m) => m.includes("armies.nope.name")));
  assert.ok(bad({ armies: { empire: { units: { "unit-nope": { name: "x" } } } } }).some((m) => m.includes("unit-nope")));
  assert.ok(bad({ armies: { empire: { units: { "unit-halberdiers": { attacks: "9" } } } } }).some((m) => m.includes("attacks")));
  assert.ok(bad({ armies: { empire: { name: " " } } }).some((m) => m.includes("empty text")));
  assert.ok(bad({ armies: { empire: { name: 5 } } }).some((m) => m.includes("must be a text")));
  assert.ok(bad({ language: "en" }).some((m) => m.includes("base language")));
  assert.ok(bad({ language: "Czech" }).some((m) => m.includes("language must be")));
  assert.ok(bad({ languageName: "" }).some((m) => m.includes("languageName")));
  assert.ok(validateTranslation(armiesCs, ARMIES, "de").some((m) => m.includes("does not match")));
  // překlad armád nepatří do balíčku pravidel
  assert.ok(validateTranslation(armiesCs, RULES).length > 0);
  assert.ok(validatePack({ ...ARMIES, translations: { cs: { ...armiesCs, armies: { nope: { name: "x" } } } } }).length > 0);
  assert.ok(validatePack({ ...ARMIES, translations: [] }).length > 0);
  for (const garbage of [null, 1, "x", [], { language: "cs", languageName: "C", armies: [1] }]) assert.ok(validateTranslation(garbage, ARMIES).length > 0);
});

test("extends keeps translations of armies the pack does not replace", () => {
  const base = withArmiesTranslations(ARMIES, [armiesCs]);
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
  assert.ok(!("translations" in withArmiesTranslations(ARMIES, [])));
});

test("bundled packs carry a Czech translation that passes validation", () => {
  assert.deepEqual(packLanguages(BUNDLED_RULES), ["en", "cs"]);
  assert.deepEqual(packLanguages(BUNDLED_ARMIES), ["en", "cs"]);
  assert.equal(packLanguageNames(BUNDLED_ARMIES).cs, "Čeština");
  assert.ok(translationCoverage(BUNDLED_ARMIES, "cs").translated > 0);
});

test("bundled Czech covers every text of the game aids", () => {
  const cs = BUNDLED_RULES.translations?.cs?.aids;
  for (const s of BUNDLED_RULES.aids!.overview) {
    assert.ok(cs?.overview?.[s.id]?.title, `${s.id} title`);
    for (const l of s.lines) assert.ok(cs?.overview?.[s.id]?.lines?.[l.id], `${s.id}/${l.id}`);
  }
  for (const t of BUNDLED_RULES.aids!.tables) {
    const tt = cs?.tables?.[t.id];
    assert.ok(tt?.title, `${t.id} title`);
    for (const r of t.rows) assert.ok(tt?.rows?.[r.id]?.title && tt.rows[r.id]!.text, `${t.id}/${r.id}`);
    for (const n of t.notes ?? []) assert.ok(tt?.notes?.[n.id], `${t.id} note ${n.id}`);
  }
  assert.ok(translatableTexts(RULES).has("aids.tables.aid-blunder.rows.crazy.text"));
  assert.ok(validateTranslation({ language: "cs", languageName: "Čeština", aids: { tables: { "aid-nope": { title: "x" } } } }, RULES).length > 0);
});
