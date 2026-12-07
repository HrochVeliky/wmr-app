import { test } from "node:test";
import assert from "node:assert/strict";
import { cs } from "../src/i18n/cs.ts";
import { en } from "../src/i18n/en.ts";
import type { MessageKey } from "../src/i18n/en.ts";
import { languageFromLocale, placeholders, translate } from "../src/i18n/translate.ts";

test("cs has the same keys and placeholders as en", () => {
  assert.deepEqual(Object.keys(cs).sort(), Object.keys(en).sort());
  for (const k of Object.keys(en) as MessageKey[]) assert.deepEqual(placeholders(cs[k]), placeholders(en[k]), k);
});

test("czech plurals", () => {
  const n = (count: number) => translate("cs", "common.units", { count });
  assert.deepEqual([n(1), n(3), n(5), n(0)], ["1 jednotka", "3 jednotky", "5 jednotek", "0 jednotek"]);
  assert.equal(translate("en", "common.units", { count: 1 }), "1 unit");
  assert.equal(translate("en", "common.units", { count: 4 }), "4 units");
});

test("placeholders are filled", () => {
  assert.equal(translate("cs", "army.remaining", { left: 5 }), "zbývá 5 b.");
  assert.equal(translate("en", "army.remaining", {}), "{left} pts left");
});

test("language from device locale", () => {
  assert.equal(languageFromLocale("cs-CZ"), "cs");
  assert.equal(languageFromLocale("sk"), "cs");
  assert.equal(languageFromLocale("de-DE"), "en");
  assert.equal(languageFromLocale(undefined), "en");
});
