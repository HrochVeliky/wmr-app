import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { BUNDLED_ARMIES, emblemErrors, validateArmyDefinition, withArmiesTranslations } from "../src/index.ts";
import type { ArmiesPack, PackIndex } from "../src/index.ts";

test("every official army has a valid emblem", () => {
  for (const a of BUNDLED_ARMIES.armies) {
    assert.ok(a.emblem && a.emblem.shapes.length > 0, `${a.id} has an emblem`);
    assert.deepEqual(emblemErrors(a.emblem), [], a.id);
  }
});

test("experimental pack keeps emblems of patched armies and has its own for new armies", () => {
  const dir = mkdtempSync(join(tmpdir(), "wmr-emb-"));
  execFileSync("node", [join(import.meta.dirname, "..", "scripts", "build.ts"), "--publish", dir], { stdio: "pipe" });
  const index = JSON.parse(readFileSync(join(dir, "index.json"), "utf8")) as PackIndex;
  const entry = index.packs.find((p) => p.id === "wmr-armies-experimental")!;
  const exp = JSON.parse(readFileSync(join(dir, entry.url), "utf8")) as ArmiesPack;
  for (const a of exp.armies) assert.ok(a.emblem && a.emblem.shapes.length > 0, `${a.id} has an emblem`);
  const empire = exp.armies.find((a) => a.id === "empire")!;
  assert.deepEqual(empire.emblem, BUNDLED_ARMIES.armies.find((a) => a.id === "empire")!.emblem);
});

test("translations keep the emblem", () => {
  const cs = withArmiesTranslations(BUNDLED_ARMIES, BUNDLED_ARMIES.translations?.cs ? [BUNDLED_ARMIES.translations.cs] : []);
  const a = cs.armies.find((x) => x.id === "dwarfs")!;
  assert.deepEqual(a.emblem, BUNDLED_ARMIES.armies.find((x) => x.id === "dwarfs")!.emblem);
});

test("emblem validation rejects anything outside the allowed subset", () => {
  const ok = { shapes: [{ el: "g", transform: "translate(2 -5) scale(0.9)", children: [{ el: "circle", cx: 32, cy: 32, r: 10, fill: "gold" }] }] };
  assert.deepEqual(emblemErrors(ok), []);
  assert.deepEqual(emblemErrors({ ...ok, shield: { scale: 0.8, x: 6, y: 4.5 }, symbol: { scale: 1.3, x: -10, y: -8 } }), []);
  const bad = [
    { shapes: [{ el: "image", href: "https://example.com/x.png" }] },
    { shapes: [{ el: "path", d: "M0 0L10 10", fill: "#ff0000" }] },
    { shapes: [{ el: "path", d: "M0 0 url(javascript:x)" }] },
    { shapes: [{ el: "path", d: "M0 0", onPress: "x" }] },
    { shapes: [{ el: "g", transform: "matrix(1 0 0 1 0 0)", children: [] }] },
    { shapes: [{ el: "circle", cx: "32", cy: 32, r: 4 }] },
    { shapes: [{ el: "rect", children: [] }] },
    { shapes: Array.from({ length: 201 }, () => ({ el: "circle", cx: 1, cy: 1, r: 1 })) },
    "<svg/>",
    { shapes: [], shield: { scale: 0, x: 0, y: 0 } },
    { shapes: [], symbol: { scale: 1, x: "4", y: 0 } },
    { shapes: [], shield: { scale: 1, x: 0, y: 0, rotate: 5 } },
    { shapes: [], extra: true },
  ];
  for (const b of bad) assert.notDeepEqual(emblemErrors(b), [], JSON.stringify(b).slice(0, 80));
  const army = structuredClone(BUNDLED_ARMIES.armies[0]!) as unknown as Record<string, unknown>;
  army.emblem = bad[0];
  assert.ok(validateArmyDefinition(army).some((m) => m.includes("emblem")));
});

test("every official army says where its emblem sits in the shield and as a symbol", () => {
  for (const a of BUNDLED_ARMIES.armies) {
    assert.ok(a.emblem?.shield && a.emblem.symbol, a.id);
  }
});
