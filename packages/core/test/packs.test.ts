import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { BUNDLED_ARMIES, BUNDLED_RULES, mergeArmiesPack } from "@wmr/data";
import type { ArmiesPack, DataPack, PackIndex, PackIndexEntry, PackType, RulesPack } from "@wmr/data";
import { PackManager, PackError, packRef, parseIndex, resolvePackUrl, resolveArmy, validateArmy, decodeArmy, encodeArmy, packContext, isCompatible } from "../src/index.ts";
import type { PackStore, ArmyList } from "../src/index.ts";

const INDEX_URL = "https://example.test/data/index.json";
const sha256 = async (t: string) => createHash("sha256").update(t, "utf8").digest("hex");
const BUNDLED = { rules: BUNDLED_RULES, armies: BUNDLED_ARMIES };

function memoryStore(): PackStore & { packs: Map<string, DataPack>; active: Map<PackType, string> } {
  const s = {
    packs: new Map<string, DataPack>(),
    active: new Map<PackType, string>(),
    async list() {
      return [...s.packs.values()];
    },
    async put(p: DataPack) {
      s.packs.set(packRef(p), p);
    },
    async remove(ref: string) {
      s.packs.delete(ref);
    },
    async getActive(type: PackType) {
      return s.active.get(type) ?? null;
    },
    async setActive(type: PackType, ref: string) {
      s.active.set(type, ref);
    },
  };
  return s;
}

/** Vyrobí "server": index + soubory balíčků, a fetchText, který je vrací. */
async function server(packs: DataPack[], tweak?: (e: PackIndexEntry, text: string) => void) {
  const files = new Map<string, string>();
  const index: PackIndex = { schema: 3, generatedAt: "now", packs: [] };
  for (const p of packs) {
    const text = JSON.stringify(p);
    const entry: PackIndexEntry = {
      type: p.type,
      id: p.id,
      name: p.name,
      channel: p.channel,
      version: p.version,
      schema: p.schema,
      url: `packs/${packRef(p)}.json`,
      sha256: await sha256(text),
      bytes: text.length,
      ...(p.type === "armies" ? { armies: p.armies.map((a) => a.id), rulesCompat: p.rulesCompat } : {}),
    };
    tweak?.(entry, text);
    files.set(`https://example.test/data/${entry.url}`, text);
    index.packs.push(entry);
  }
  files.set(INDEX_URL, JSON.stringify(index));
  const fetched: string[] = [];
  return {
    files,
    index,
    fetched,
    fetchText: async (url: string) => {
      fetched.push(url);
      const t = files.get(url);
      if (t === undefined) throw new Error(`404 ${url}`);
      return t;
    },
  };
}

const experimental: ArmiesPack = (() => {
  const empire = structuredClone(BUNDLED_ARMIES.armies.find((a) => a.id === "empire")!);
  empire.units.find((u) => u.id === "unit-knights")!.points = 105; // pokusná změna bodů
  return mergeArmiesPack(
    { schema: 3, type: "armies", id: "wmr-armies-experimental", name: "Experimental", channel: "experimental", version: "2.27-exp.1" },
    [empire],
    BUNDLED_ARMIES,
  );
})();

const armies227: ArmiesPack = { ...structuredClone(BUNDLED_ARMIES), version: "2.27" };
/** Nová verze pravidel: Sword of Might zdražil. */
const rules220: RulesPack = (() => {
  const r = { ...structuredClone(BUNDLED_RULES), version: "2.2.0" };
  r.items.items.find((i) => i.id === "item-sword-of-might")!.points = 15;
  return r;
})();

function manager(srv: Awaited<ReturnType<typeof server>>, store = memoryStore()) {
  return { store, m: new PackManager({ bundled: BUNDLED, store, fetchText: srv.fetchText, sha256, indexUrl: INDEX_URL }) };
}

const refs = (packs: DataPack[]) => packs.map(packRef);

test("mergeArmiesPack: own army replaces base army, new ids are added, the rest is inherited", () => {
  const base = BUNDLED_ARMIES;
  const modified = structuredClone(base.armies.find((a) => a.id === "empire")!);
  modified.name = "Empire (test)";
  const extra = structuredClone(base.armies.find((a) => a.id === "empire")!);
  extra.id = "new-army";
  const merged = mergeArmiesPack({ schema: 3, type: "armies", id: "x", name: "x", channel: "experimental", version: "1" }, [modified, extra], base);
  assert.equal(merged.armies.length, base.armies.length + 1);
  assert.equal(merged.armies.find((a) => a.id === "empire")!.name, "Empire (test)");
  assert.deepEqual(merged.rulesCompat, base.rulesCompat);
  assert.deepEqual(merged.selection, base.selection);
  assert.equal(merged.regiments, base.regiments);
  assert.throws(() => mergeArmiesPack({ schema: 3, type: "armies", id: "y", name: "y", channel: "experimental", version: "1" }, []), /rulesCompat and selection/);
});

test("starts with the bundled rules and armies packs as active (offline from the first minute)", async () => {
  const srv = await server([]);
  const { m } = manager(srv);
  const active = await m.getActive();
  assert.equal(packRef(active.rules), "wmr-rules@2.1.0");
  assert.equal(packRef(active.armies), "wmr-armies@2.26");
  assert.deepEqual(refs(await m.installed()), ["wmr-rules@2.1.0", "wmr-armies@2.26"]);
  assert.deepEqual(refs(await m.installed("rules")), ["wmr-rules@2.1.0"]);
  assert.equal(srv.fetched.length, 0); // žádná síť bez výslovné akce
  assert.ok(isCompatible(active.rules, active.armies));
});

test("old stored packs without a type are ignored", async () => {
  const srv = await server([]);
  const store = memoryStore();
  const old = { schema: 2, id: "wmr-official", name: "old", channel: "stable", version: "2.26", armies: BUNDLED_ARMIES.armies } as unknown as DataPack;
  store.packs.set("wmr-official@2.26", old);
  store.active.set("armies", "wmr-official@2.26");
  const { m } = manager(srv, store);
  assert.deepEqual(refs(await m.installed()), ["wmr-rules@2.1.0", "wmr-armies@2.26"]);
  assert.equal(packRef((await m.getActive()).armies), "wmr-armies@2.26");
});

test("checkForUpdates lists only packs that are not installed yet, of both types", async () => {
  const srv = await server([BUNDLED_RULES, BUNDLED_ARMIES, experimental, armies227, rules220]);
  const { m } = manager(srv);
  const { available, incompatible } = await m.checkForUpdates();
  assert.deepEqual(available.map(packRef).sort(), ["wmr-armies-experimental@2.27-exp.1", "wmr-armies@2.27", "wmr-rules@2.2.0"]);
  assert.deepEqual(available.find((e) => e.id === "wmr-rules")!.type, "rules");
  assert.deepEqual(incompatible, []);
});

test("install → activate → switch back; each type switches on its own and data really changes", async () => {
  const srv = await server([experimental, rules220]);
  const { m, store } = manager(srv);
  const { available } = await m.checkForUpdates();
  for (const e of available) await m.install(e);
  assert.equal(store.packs.size, 2);

  await m.activate("wmr-armies-experimental@2.27-exp.1");
  let active = await m.getActive();
  assert.equal(packRef(active.armies), "wmr-armies-experimental@2.27-exp.1");
  assert.equal(packRef(active.rules), "wmr-rules@2.1.0"); // pravidla se nezměnila
  assert.equal(active.armies.armies.find((a) => a.id === "empire")!.units.find((u) => u.id === "unit-knights")!.points, 105);

  await m.activate("wmr-rules@2.2.0");
  active = await m.getActive();
  assert.equal(packRef(active.rules), "wmr-rules@2.2.0");
  assert.equal(packRef(active.armies), "wmr-armies-experimental@2.27-exp.1");
  assert.equal(isCompatible(active.rules, active.armies), false); // armády 2.26 se hlásí jen k pravidlům 2.1.0

  await m.activate("wmr-armies@2.26");
  assert.equal((await m.getActive()).armies.armies.find((a) => a.id === "empire")!.units.find((u) => u.id === "unit-knights")!.points, 110);
});

test("corrupted download (checksum mismatch) is rejected and not stored", async () => {
  const srv = await server([experimental], (e) => {
    e.sha256 = "0".repeat(64);
  });
  const { m, store } = manager(srv);
  const { available } = await m.checkForUpdates();
  await assert.rejects(() => m.install(available[0]!), /Checksum mismatch/);
  assert.equal(store.packs.size, 0);
});

test("pack with invalid content is rejected even when the checksum matches", async () => {
  const broken = structuredClone(experimental);
  broken.armies[0]!.units[0]!.points = "lots" as unknown as number;
  const brokenRules = structuredClone(rules220);
  brokenRules.items.maxPerHost = 0;
  const srv = await server([broken, brokenRules]);
  const { m, store } = manager(srv);
  const { available } = await m.checkForUpdates();
  for (const e of available) await assert.rejects(() => m.install(e), /Invalid pack/);
  assert.equal(store.packs.size, 0);
});

test("pack with a dangling reference is rejected", async () => {
  const broken = structuredClone(experimental);
  broken.armies[0]!.constraints = [{ kind: "requires", unit: "war-altar", anyOf: ["no-such-unit"] }];
  const srv = await server([broken]);
  const { m } = manager(srv);
  const { available } = await m.checkForUpdates();
  await assert.rejects(() => m.install(available[0]!), /unknown unit/);
});

test("pack whose content does not match its index entry is rejected (id, version or type)", async () => {
  const srv = await server([experimental]);
  const entry = srv.index.packs[0]!;
  const other = JSON.stringify({ ...armies227 });
  srv.files.set(`https://example.test/data/${entry.url}`, other);
  entry.sha256 = await sha256(other);
  const { m } = manager(srv);
  await assert.rejects(() => m.install(entry), /does not match the index entry/);

  const srv2 = await server([rules220]);
  srv2.index.packs[0]!.type = "armies";
  await assert.rejects(() => manager(srv2).m.install(srv2.index.packs[0]!), /does not match the index entry/);
});

test("newer pack schema is reported as incompatible and cannot be installed", async () => {
  const future = { ...structuredClone(experimental), schema: 4 };
  const srv = await server([future]);
  const { m } = manager(srv);
  const { available, incompatible } = await m.checkForUpdates();
  assert.equal(available.length, 0);
  assert.equal(incompatible.length, 1);
  await assert.rejects(() => m.install(incompatible[0]!), /newer version of the app/);
});

test("an index entry cannot point outside the index folder", () => {
  assert.throws(() => resolvePackUrl(INDEX_URL, "https://evil.test/p.json"), PackError);
  assert.throws(() => resolvePackUrl(INDEX_URL, "../secret.json"), PackError);
  assert.throws(() => resolvePackUrl(INDEX_URL, "/etc/passwd"), PackError);
  assert.throws(() => resolvePackUrl("http://example.test/index.json", "p.json"), PackError);
  assert.equal(resolvePackUrl(INDEX_URL, "packs/a.json"), "https://example.test/data/packs/a.json");
});

test("parseIndex skips unreadable entries and rejects garbage", () => {
  const good = { type: "armies", id: "wmr-armies", name: "x", channel: "stable", version: "2.26", schema: 3, url: "p.json", sha256: "a".repeat(64), bytes: 10, armies: [] };
  const rules = { ...good, type: "rules", id: "wmr-rules", armies: undefined };
  const idx = parseIndex(
    JSON.stringify({ schema: 3, generatedAt: "", packs: [good, rules, { id: "BAD ID" }, { ...good, sha256: "zz" }, { ...good, channel: "custom" }, { ...good, type: undefined }, { ...good, type: "maps" }] }),
  );
  assert.deepEqual(idx.packs.map((p) => p.type), ["armies", "rules"]);
  assert.throws(() => parseIndex("not json"), PackError);
  assert.throws(() => parseIndex(JSON.stringify({ nope: 1 })), PackError);
});

test("import: custom pack of either type is marked custom; 'wmr-' ids and duplicates are refused", async () => {
  const srv = await server([]);
  const { m } = manager(srv);
  const homebrew = { ...structuredClone(experimental), id: "my-homebrew", channel: "stable" as const, version: "1" };
  const imported = await m.importPack(JSON.stringify(homebrew));
  assert.equal(imported.channel, "custom"); // nelze se vydávat za oficiální
  await assert.rejects(() => m.importPack(JSON.stringify(homebrew)), /already installed/);
  await assert.rejects(() => m.importPack(JSON.stringify({ ...homebrew, id: "wmr-armies", version: "9" })), /must not start with "wmr-"/);
  await assert.rejects(() => m.importPack("{}"), /Invalid pack/);
  const houseRules = await m.importPack(JSON.stringify({ ...structuredClone(rules220), id: "house-rules", version: "1" }));
  assert.equal(houseRules.type, "rules");
  assert.deepEqual(refs(await m.installed("rules")), ["wmr-rules@2.1.0", "house-rules@1"]);
});

test("remove: bundled cannot be removed; removing an active pack falls back to the bundled pack of its type", async () => {
  const srv = await server([experimental, rules220]);
  const { m } = manager(srv);
  const { available } = await m.checkForUpdates();
  for (const e of available) await m.install(e);
  await m.activate("wmr-armies-experimental@2.27-exp.1");
  await m.activate("wmr-rules@2.2.0");
  await m.remove("wmr-armies-experimental@2.27-exp.1");
  let active = await m.getActive();
  assert.equal(packRef(active.armies), "wmr-armies@2.26");
  assert.equal(packRef(active.rules), "wmr-rules@2.2.0");
  await m.remove("wmr-rules@2.2.0");
  active = await m.getActive();
  assert.equal(packRef(active.rules), "wmr-rules@2.1.0");
  await assert.rejects(() => m.remove("wmr-armies@2.26"), /bundled pack cannot be removed/);
  await assert.rejects(() => m.remove("wmr-rules@2.1.0"), /bundled pack cannot be removed/);
});

const oldArmy = (): ArmyList => ({
  armyId: "empire",
  rules: "wmr-rules@2.1.0",
  armies: "wmr-armies@2.26",
  createdAt: "2026-12-07T07:41:55Z",
  size: 1000,
  name: "Old army",
  entries: [
    { unit: "char-general" },
    { unit: "unit-halberdiers" },
    { unit: "unit-halberdiers" },
    { unit: "unit-crossbowmen" },
    { unit: "unit-crossbowmen" },
    { unit: "unit-knights", items: ["item-sword-of-might"] },
  ],
});

test("saved armies stay pinned to the rules and armies packs they were built with", async () => {
  const srv = await server([armies227, experimental, rules220]);
  const { m } = manager(srv);
  const list = oldArmy();
  // nainstalovat a aktivovat nové verze – stará armáda se pořád počítá podle starých
  const { available } = await m.checkForUpdates();
  for (const e of available) await m.install(e);
  await m.activate("wmr-armies-experimental@2.27-exp.1");
  await m.activate("wmr-rules@2.2.0");
  const r = await m.resolve(list);
  assert.equal(r.exact, true);
  assert.equal(packRef(r.rules), "wmr-rules@2.1.0");
  assert.equal(packRef(r.armies), "wmr-armies@2.26");
  assert.ok(r.compatible);
  const ctx = packContext(r.rules, r.armies);
  assert.deepEqual(validateArmy(r.def!, list, ctx), []);
});

test("army pinned to packs that are not installed falls back to the active packs per type and says so", () => {
  const list = decodeArmy("WMR2:empire:wmr-rules@2.1.0:wmr-armies@9.99:1000:20261207T074155Z:Friend:char-general,unit-halberdiers*2,unit-crossbowmen*2");
  const r = resolveArmy(list, [BUNDLED_RULES, BUNDLED_ARMIES], BUNDLED);
  assert.equal(r.exact, false);
  assert.equal(r.rulesExact, true);
  assert.equal(r.armiesExact, false);
  assert.deepEqual(r.wanted, { rules: "wmr-rules@2.1.0", armies: "wmr-armies@9.99" });
  assert.ok(r.def); // dá se zobrazit a zvalidovat podle aktivního balíčku
  assert.equal(encodeArmy(list).split(":")[3], "wmr-armies@9.99"); // připnutí se při sdílení neztratí
});

test("old WMR1 army resolves exactly against the split bundled packs", () => {
  const list = decodeArmy("WMR1:empire:wmr-official@2.26:1000:Old:char-general,unit-halberdiers*2,unit-crossbowmen*2");
  const r = resolveArmy(list, [BUNDLED_RULES, BUNDLED_ARMIES], BUNDLED);
  assert.equal(r.exact, true);
});
