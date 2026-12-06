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

test("validator rejects malformed items", () => {
  const good = structuredClone(BUNDLED_PACK);
  const pack = (mutate: (p: typeof good) => void) => {
    const p = structuredClone(good);
    mutate(p);
    return validatePack(p);
  };
  assert.deepEqual(pack(() => {}), []);
  // general items
  assert.ok(pack((p) => { p.items!.items[0]!.id = "battle-banner"; }).some((m) => m.includes("item-")));
  assert.ok(pack((p) => { p.items!.items[0]!.host = []; }).some((m) => m.includes("host")));
  assert.ok(pack((p) => { (p.items!.items[0] as { points?: number }).points = 5; }).some((m) => m.includes("exactly one of points or variants"))); // Battle Banner has variants already
  assert.ok(pack((p) => { (p.items!.items[0]!.variants![0]!.requires as { attacksMin?: unknown }).attacksMin = "5"; }).some((m) => m.includes("attacksMin")));
  assert.ok(pack((p) => { delete p.items!.items[0]!.summary; }).some((m) => m.includes("needs a summary")));
  assert.ok(pack((p) => { p.items!.items[0]!.excludeArmies = ["no-such-army"]; }).some((m) => m.includes("unknown army")));
  assert.ok(pack((p) => { p.items!.items[0]!.host = [{ units: ["char-nobody"] }]; }).some((m) => m.includes("unknown unit")));
  assert.ok(pack((p) => { p.items!.items[0]!.kind = "upgrade"; }).some((m) => m.includes("cannot be upgrades")));
  assert.ok(pack((p) => { p.items!.items[1]!.id = p.items!.items[0]!.id; }).some((m) => m.includes("duplicate")));
  assert.ok(pack((p) => { p.items!.maxPerHost = 0; }).some((m) => m.includes("maxPerHost")));
  // army-specific items
  const dwarfs = (p: typeof good) => p.armies.find((a) => a.id === "dwarfs")!;
  assert.ok(pack((p) => { dwarfs(p).items![0]!.id = "mount-anvil"; }).some((m) => m.includes("item-")));
  assert.ok(pack((p) => { dwarfs(p).items![0]!.rules = ["r999"]; }).some((m) => m.includes("unknown rule")));
  assert.ok(pack((p) => { dwarfs(p).items![0]!.host = [{ units: ["char-nobody"] }]; }).some((m) => m.includes("unknown unit")));
  assert.ok(pack((p) => { dwarfs(p).constraints!.push({ kind: "absoluteMax", unit: "item-nope", max: 1 }); }).some((m) => m.includes("unknown unit")));
  assert.ok(pack((p) => { dwarfs(p).units[0]!.id = "knights"; }).some((m) => m.includes("must start with")));
  assert.ok(pack((p) => { (dwarfs(p).units[0] as { noItems?: unknown }).noItems = "yes"; }).some((m) => m.includes("noItems")));
});
