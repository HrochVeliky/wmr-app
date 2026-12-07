import { test } from "node:test";
import assert from "node:assert/strict";
import { BUNDLED_RULES } from "@wmr/data";
import type { RulesPack } from "@wmr/data";
import { aidRowFor, aidRowLabel, gameAids, localizePack } from "../src/index.ts";

const table = (rules: RulesPack, id: string) => gameAids(rules).tables.find((t) => t.id === id)!;

test("row labels show the roll range or the value", () => {
  const off = table(BUNDLED_RULES, "aid-off-table");
  assert.deepEqual(off.rows.map(aidRowLabel), ["≤ 0", "1–2", "3–4", "5+"]);
  assert.deepEqual(table(BUNDLED_RULES, "aid-blunder").rows.map(aidRowLabel), ["1", "2–3", "4–5", "6"]);
  assert.deepEqual(table(BUNDLED_RULES, "aid-scouting").rows.map(aidRowLabel), ["3", "2", "1"]);
});

test("a roll after modifiers finds its row", () => {
  const off = table(BUNDLED_RULES, "aid-off-table");
  assert.equal(aidRowFor(off, 4 - 1)?.id, "back-halt");
  assert.equal(aidRowFor(off, 1 - 3)?.id, "lost");
  assert.equal(aidRowFor(table(BUNDLED_RULES, "aid-scouting"), 3), undefined);
});

test("game aids are localized and fall back to English", () => {
  const cs = localizePack(BUNDLED_RULES, "cs");
  assert.equal(table(cs, "aid-blunder").title, "Přehmat");
  assert.equal(table(cs, "aid-off-table").modifier?.step, -1);
  assert.equal(table(cs, "aid-scouting").rows[0]!.value, "3");
  assert.equal(gameAids(cs).overview.length, gameAids(BUNDLED_RULES).overview.length);
  const { aids: _drop, ...old } = BUNDLED_RULES;
  assert.deepEqual(gameAids(old as RulesPack).tables, []);
});
