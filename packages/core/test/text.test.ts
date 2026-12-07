import { test } from "node:test";
import assert from "node:assert/strict";
import { BUNDLED_ARMIES, BUNDLED_RULES, findArmy } from "@wmr/data";
import { armyListText, packContext } from "../src/index.ts";

test("army list as text groups identical entries", () => {
  const empire = findArmy(BUNDLED_ARMIES, "empire")!;
  const text = armyListText(
    empire,
    {
      armyId: "empire",
      rules: "wmr-rules@2.1.0",
      armies: "wmr-armies@2.26",
      createdAt: "2026-12-07T07:41:55Z",
      size: 1000,
      name: "Test",
      entries: [{ unit: "char-general" }, { unit: "unit-halberdiers" }, { unit: "unit-halberdiers" }],
    },
    packContext(BUNDLED_RULES, BUNDLED_ARMIES),
  );
  assert.equal(text, ["Test", "Empire · 215/1000 pts · wmr-armies@2.26 + wmr-rules@2.1.0", "", "General — 125 pts", "2× Halberdiers — 90 pts"].join("\n"));
});
