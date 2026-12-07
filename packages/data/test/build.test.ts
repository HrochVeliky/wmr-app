import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { BUNDLED_ARMIES, BUNDLED_RULES, validatePack, validatePackPair, validateArmyDefinition } from "../src/index.ts";
import type { PackIndex } from "../src/index.ts";

test("bundled rules and armies packs are valid and compatible", () => {
  assert.deepEqual(validatePack(BUNDLED_RULES), []);
  assert.deepEqual(validatePack(BUNDLED_ARMIES), []);
  assert.deepEqual(validatePackPair(BUNDLED_RULES, BUNDLED_ARMIES), []);
  assert.equal(BUNDLED_RULES.id, "wmr-rules");
  assert.equal(BUNDLED_RULES.type, "rules");
  assert.equal(BUNDLED_ARMIES.id, "wmr-armies");
  assert.equal(BUNDLED_ARMIES.type, "armies");
  assert.equal(BUNDLED_ARMIES.rulesCompat.id, BUNDLED_RULES.id);
  assert.ok(BUNDLED_ARMIES.rulesCompat.versions.includes(BUNDLED_RULES.version));
});

test("rules pack holds the rulebook content, armies pack the army lists", () => {
  // obecné předměty jsou v obou knihách, proto patří do pravidel
  assert.equal(BUNDLED_RULES.items.items.length, 18);
  assert.equal(BUNDLED_RULES.items.maxPerHost, 1);
  assert.equal(BUNDLED_RULES.items.uniquePerArmy, true);
  assert.deepEqual(BUNDLED_RULES.items.troopTypes, ["infantry", "cavalry", "chariot"]);
  assert.equal(BUNDLED_RULES.items.flyingAllowed, false);
  // obecná pravidla magie jsou v knize pravidel, kouzla u armád
  assert.equal(BUNDLED_RULES.magic?.source.page, 76);
  assert.ok((BUNDLED_RULES.magic?.rules.length ?? 0) >= 4);
  assert.ok(!("magic" in BUNDLED_ARMIES));
  assert.ok(!("items" in BUNDLED_ARMIES));
  assert.ok(!("armies" in BUNDLED_RULES));
  assert.equal(BUNDLED_ARMIES.armies.length, 25);
  assert.ok(BUNDLED_ARMIES.regiments);
  assert.deepEqual(BUNDLED_ARMIES.selection, { tierPoints: 1000, generals: 1 });
});

test("a pack of one type must not carry the other type's content", () => {
  assert.ok(validatePack({ ...BUNDLED_RULES, armies: BUNDLED_ARMIES.armies }).some((m) => m.includes("must not contain armies")));
  assert.ok(validatePack({ ...BUNDLED_ARMIES, items: BUNDLED_RULES.items }).some((m) => m.includes("must not contain general items")));
  assert.ok(validatePack({ ...BUNDLED_ARMIES, type: "maps" }).some((m) => m.includes("pack.type")));
  assert.ok(validatePack({ ...BUNDLED_ARMIES, rulesCompat: { id: "wmr-rules", versions: [] } }).some((m) => m.includes("rulesCompat")));
  assert.ok(validatePack({ ...BUNDLED_ARMIES, selection: { tierPoints: 0, generals: 1 } }).some((m) => m.includes("selection")));
});

test("validator survives hostile / garbage input without throwing", () => {
  for (const bad of [null, 1, "x", [], {}, { type: "armies", armies: "x" }, { type: "armies", armies: [null] }, { type: "armies", armies: [{ units: [1] }] }, { type: "rules", items: null }]) {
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
  const types = index.packs.map((p) => `${p.type}:${p.id}`).sort();
  assert.deepEqual(types, ["armies:wmr-armies", "armies:wmr-armies-experimental", "rules:wmr-rules"]);
  for (const e of index.packs) assert.equal(e.armies !== undefined, e.type === "armies");
});

test("validator rejects malformed items", () => {
  const rules = (mutate: (p: typeof BUNDLED_RULES) => void) => {
    const p = structuredClone(BUNDLED_RULES);
    mutate(p);
    return validatePack(p);
  };
  // odkazy obecných předmětů na armády a jednotky se kontrolují ve dvojici s balíčkem armád
  const pair = (mutate: (p: typeof BUNDLED_RULES) => void) => {
    const p = structuredClone(BUNDLED_RULES);
    mutate(p);
    return validatePackPair(p, BUNDLED_ARMIES);
  };
  const pack = (mutate: (p: typeof BUNDLED_ARMIES) => void) => {
    const p = structuredClone(BUNDLED_ARMIES);
    mutate(p);
    return validatePack(p);
  };
  assert.deepEqual(rules(() => {}), []);
  assert.deepEqual(pack(() => {}), []);
  // general items
  assert.ok(rules((p) => { p.items.items[0]!.id = "battle-banner"; }).some((m) => m.includes("item-")));
  assert.ok(rules((p) => { p.items.items[0]!.host = []; }).some((m) => m.includes("host")));
  assert.ok(rules((p) => { (p.items.items[0] as { points?: number }).points = 5; }).some((m) => m.includes("exactly one of points or variants"))); // Battle Banner has variants already
  assert.ok(rules((p) => { (p.items.items[0]!.variants![0]!.requires as { attacksMin?: unknown }).attacksMin = "5"; }).some((m) => m.includes("attacksMin")));
  assert.ok(rules((p) => { delete p.items.items[0]!.summary; }).some((m) => m.includes("needs a summary")));
  assert.ok(pair((p) => { p.items.items[0]!.excludeArmies = ["no-such-army"]; }).some((m) => m.includes("unknown army")));
  assert.ok(pair((p) => { p.items.items[0]!.host = [{ units: ["char-nobody"] }]; }).some((m) => m.includes("unknown unit")));
  assert.ok(pair((p) => { p.items.items[0]!.id = "item-anvil"; }).some((m) => m.includes("duplicate")));
  assert.ok(rules((p) => { (p.items as { troopTypes?: unknown }).troopTypes = "infantry"; }).some((m) => m.includes("troopTypes")));
  assert.ok(rules((p) => { delete (p.items as { flyingAllowed?: boolean }).flyingAllowed; }).some((m) => m.includes("flyingAllowed")));
  assert.ok(rules((p) => { p.items.items[0]!.kind = "upgrade"; }).some((m) => m.includes("cannot be upgrades")));
  assert.ok(rules((p) => { p.items.items[1]!.id = p.items.items[0]!.id; }).some((m) => m.includes("duplicate")));
  assert.ok(rules((p) => { p.items.maxPerHost = 0; }).some((m) => m.includes("maxPerHost")));
  // army-specific items
  const dwarfs = (p: typeof BUNDLED_ARMIES) => p.armies.find((a) => a.id === "dwarfs")!;
  assert.ok(pack((p) => { dwarfs(p).items![0]!.id = "mount-anvil"; }).some((m) => m.includes("item-")));
  assert.ok(pack((p) => { dwarfs(p).items![0]!.rules = ["r999"]; }).some((m) => m.includes("unknown rule")));
  assert.ok(pack((p) => { dwarfs(p).items![0]!.host = [{ units: ["char-nobody"] }]; }).some((m) => m.includes("unknown unit")));
  assert.ok(pack((p) => { dwarfs(p).constraints!.push({ kind: "absoluteMax", unit: "item-nope", max: 1 }); }).some((m) => m.includes("unknown unit")));
  assert.ok(pack((p) => { dwarfs(p).units[0]!.id = "knights"; }).some((m) => m.includes("must start with")));
  assert.ok(pack((p) => { (dwarfs(p).units[0] as { noItems?: unknown }).noItems = "yes"; }).some((m) => m.includes("noItems")));
});

test("rules pack carries game aids: overview and the key tables from the rulebook", () => {
  const aids = BUNDLED_RULES.aids!;
  assert.ok(aids.overview.length >= 4);
  const table = (id: string) => aids.tables.find((t) => t.id === id);
  assert.equal(table("aid-scouting")?.page, 82);
  assert.equal(table("aid-blunder")?.page, 61);
  assert.equal(table("aid-off-table")?.page, 25);
  assert.deepEqual(table("aid-off-table")?.modifier, { label: "Each stand already lost", step: -1, max: 3 });
  assert.equal(table("aid-blunder")?.rows.length, 4);
  assert.ok(!("aids" in BUNDLED_ARMIES));
});
