import { test } from "node:test";
import assert from "node:assert/strict";
import { BUNDLED_RULES, validateAids } from "../src/index.ts";
import type { GameAids } from "../src/index.ts";

const clone = (): GameAids => structuredClone(BUNDLED_RULES.aids!);

test("bundled game aids are valid", () => {
  assert.deepEqual(validateAids(BUNDLED_RULES.aids), []);
});

test("every roll on a dice table, after the modifier, matches exactly one row", () => {
  const a = clone();
  const off = a.tables.find((t) => t.id === "aid-off-table")!;
  off.rows = off.rows.filter((r) => r.id !== "lost"); // 0 a méně už nic nepokrývá
  assert.ok(validateAids(a).some((m) => m.includes("roll -2 matches 0 rows")));
  const b = clone();
  b.tables.find((t) => t.id === "aid-blunder")!.rows[1]!.min = 1; // 1 ve dvou řádcích
  assert.ok(validateAids(b).some((m) => m.includes("roll 1 matches 2 rows")));
});

test("ids need the aid- prefix and must be unique; reference tables need values", () => {
  const a = clone();
  a.tables[0]!.id = "scouting";
  assert.ok(validateAids(a).some((m) => m.includes("start with aid-")));
  const b = clone();
  b.tables[1]!.id = b.tables[0]!.id;
  assert.ok(validateAids(b).some((m) => m.includes("duplicate id")));
  const c = clone();
  delete c.tables.find((t) => t.id === "aid-scouting")!.rows[0]!.value;
  assert.ok(validateAids(c).some((m) => m.includes("needs value")));
});
