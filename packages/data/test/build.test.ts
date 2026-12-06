import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { BUNDLED_PACK, validatePack, validateArmyDefinition } from "../src/index.ts";
import type { PackIndex } from "../src/index.ts";

test("bundled pack is valid", () => {
  assert.deepEqual(validatePack(BUNDLED_PACK), []);
  assert.equal(BUNDLED_PACK.id, "wmr-official");
});

test("validator survives hostile / garbage input without throwing", () => {
  for (const bad of [null, 1, "x", [], {}, { armies: "x" }, { armies: [null] }, { armies: [{ units: [1] }] }]) {
    assert.ok(validatePack(bad).length > 0);
  }
  assert.ok(validateArmyDefinition({ id: "a", name: "a", source: {}, units: [], rules: [] }).length > 0);
});

test("publish writes an index whose hashes match the files", () => {
  const dir = mkdtempSync(join(tmpdir(), "wmr-pub-"));
  execFileSync("node", [join(import.meta.dirname, "..", "scripts", "build.ts"), "--publish", dir], { stdio: "pipe" });
  const index = JSON.parse(readFileSync(join(dir, "index.json"), "utf8")) as PackIndex;
  assert.ok(index.packs.length >= 2);
  for (const e of index.packs) {
    const text = readFileSync(join(dir, e.url), "utf8");
    assert.equal(createHash("sha256").update(text, "utf8").digest("hex"), e.sha256);
    assert.equal(Buffer.byteLength(text, "utf8"), e.bytes);
    assert.deepEqual(validatePack(JSON.parse(text)), []);
  }
  const ids = index.packs.map((p) => p.channel).sort();
  assert.ok(ids.includes("stable") && ids.includes("experimental"));
});
