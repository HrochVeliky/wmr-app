import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { BUNDLED_PACK, mergePack } from "@wmr/data";
import type { DataPack, PackIndex, PackIndexEntry } from "@wmr/data";
import { PackManager, PackError, packRef, parseIndex, resolvePackUrl, resolveArmy, validateArmy, decodeArmy, encodeArmy } from "../src/index.ts";
import type { PackStore, ArmyList } from "../src/index.ts";

const INDEX_URL = "https://example.test/data/index.json";
const sha256 = async (t: string) => createHash("sha256").update(t, "utf8").digest("hex");

function memoryStore(): PackStore & { packs: Map<string, DataPack>; active: string | null } {
  const s = {
    packs: new Map<string, DataPack>(),
    active: null as string | null,
    async list() {
      return [...s.packs.values()];
    },
    async put(p: DataPack) {
      s.packs.set(packRef(p), p);
    },
    async remove(ref: string) {
      s.packs.delete(ref);
    },
    async getActive() {
      return s.active;
    },
    async setActive(ref: string) {
      s.active = ref;
    },
  };
  return s;
}

/** Vyrobí "server": index + soubory balíčků, a fetchText, který je vrací. */
async function server(packs: DataPack[], tweak?: (e: PackIndexEntry, text: string) => void) {
  const files = new Map<string, string>();
  const index: PackIndex = { schema: 1, generatedAt: "now", packs: [] };
  for (const p of packs) {
    const text = JSON.stringify(p);
    const entry: PackIndexEntry = {
      id: p.id,
      name: p.name,
      channel: p.channel,
      version: p.version,
      schema: p.schema,
      url: `packs/${packRef(p)}.json`,
      sha256: await sha256(text),
      bytes: text.length,
      armies: p.armies.map((a) => a.id),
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

const experimental: DataPack = (() => {
  const empire = structuredClone(BUNDLED_PACK.armies.find((a) => a.id === "empire")!);
  empire.units.find((u) => u.id === "unit-knights")!.points = 105; // pokusná změna bodů
  return mergePack(
    { schema: 1, id: "wmr-experimental", name: "Experimental", channel: "experimental", version: "2.27-exp.1" },
    [empire],
    BUNDLED_PACK,
  );
})();

const official227: DataPack = { ...structuredClone(BUNDLED_PACK), version: "2.27" };

function manager(srv: Awaited<ReturnType<typeof server>>, store = memoryStore()) {
  return { store, m: new PackManager({ bundled: BUNDLED_PACK, store, fetchText: srv.fetchText, sha256, indexUrl: INDEX_URL }) };
}

test("mergePack: own army replaces base army, new ids are added", () => {
  const base = BUNDLED_PACK;
  const modified = structuredClone(base.armies.find((a) => a.id === "empire")!);
  modified.name = "Empire (test)";
  const extra = structuredClone(base.armies.find((a) => a.id === "empire")!);
  extra.id = "new-army";
  const merged = mergePack({ schema: 1, id: "x", name: "x", channel: "experimental", version: "1" }, [modified, extra], base);
  assert.equal(merged.armies.length, base.armies.length + 1);
  assert.equal(merged.armies.find((a) => a.id === "empire")!.name, "Empire (test)");
});

test("starts with the bundled pack as active (offline from the first minute)", async () => {
  const srv = await server([]);
  const { m } = manager(srv);
  assert.equal(packRef(await m.getActive()), "wmr-official@2.26");
  assert.deepEqual((await m.installed()).map(packRef), ["wmr-official@2.26"]);
  assert.equal(srv.fetched.length, 0); // žádná síť bez výslovné akce
});

test("checkForUpdates lists only packs that are not installed yet", async () => {
  const srv = await server([BUNDLED_PACK, experimental, official227]);
  const { m } = manager(srv);
  const { available, incompatible } = await m.checkForUpdates();
  assert.deepEqual(available.map(packRef).sort(), ["wmr-experimental@2.27-exp.1", "wmr-official@2.27"]);
  assert.deepEqual(incompatible, []);
});

test("install → activate → switch back; data really changes", async () => {
  const srv = await server([BUNDLED_PACK, experimental]);
  const { m, store } = manager(srv);
  const { available } = await m.checkForUpdates();
  const pack = await m.install(available[0]!);
  assert.equal(packRef(pack), "wmr-experimental@2.27-exp.1");
  assert.equal(store.packs.size, 1);

  await m.activate("wmr-experimental@2.27-exp.1");
  assert.equal(packRef(await m.getActive()), "wmr-experimental@2.27-exp.1");
  const knights = (await m.getActive()).armies.find((a) => a.id === "empire")!.units.find((u) => u.id === "unit-knights")!;
  assert.equal(knights.points, 105);

  await m.activate("wmr-official@2.26");
  const stable = (await m.getActive()).armies.find((a) => a.id === "empire")!.units.find((u) => u.id === "unit-knights")!;
  assert.equal(stable.points, 110);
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
  const srv = await server([broken]);
  const { m, store } = manager(srv);
  const { available } = await m.checkForUpdates();
  await assert.rejects(() => m.install(available[0]!), /Invalid pack/);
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

test("pack whose content does not match its index entry is rejected", async () => {
  const srv = await server([experimental]);
  const entry = srv.index.packs[0]!;
  const other = JSON.stringify({ ...official227 });
  srv.files.set(`https://example.test/data/${entry.url}`, other);
  entry.sha256 = await sha256(other);
  const { m } = manager(srv);
  await assert.rejects(() => m.install(entry), /does not match the index entry/);
});

test("newer pack schema is reported as incompatible and cannot be installed", async () => {
  const future = { ...structuredClone(experimental), schema: 2 };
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
  const good = { id: "wmr-official", name: "x", channel: "stable", version: "2.26", schema: 1, url: "p.json", sha256: "a".repeat(64), bytes: 10, armies: [] };
  const idx = parseIndex(JSON.stringify({ schema: 1, generatedAt: "", packs: [good, { id: "BAD ID" }, { ...good, sha256: "zz" }, { ...good, channel: "custom" }] }));
  assert.equal(idx.packs.length, 1);
  assert.throws(() => parseIndex("not json"), PackError);
  assert.throws(() => parseIndex(JSON.stringify({ nope: 1 })), PackError);
});

test("import: custom pack is marked custom; 'wmr-' ids and duplicates are refused", async () => {
  const srv = await server([]);
  const { m } = manager(srv);
  const homebrew = { ...structuredClone(experimental), id: "my-homebrew", channel: "stable" as const, version: "1" };
  const imported = await m.importPack(JSON.stringify(homebrew));
  assert.equal(imported.channel, "custom"); // nelze se vydávat za oficiální
  await assert.rejects(() => m.importPack(JSON.stringify(homebrew)), /already installed/);
  await assert.rejects(() => m.importPack(JSON.stringify({ ...homebrew, id: "wmr-official", version: "9" })), /must not start with "wmr-"/);
  await assert.rejects(() => m.importPack("{}"), /Invalid pack/);
});

test("remove: bundled cannot be removed; removing the active pack falls back to bundled", async () => {
  const srv = await server([experimental]);
  const { m } = manager(srv);
  const { available } = await m.checkForUpdates();
  await m.install(available[0]!);
  await m.activate("wmr-experimental@2.27-exp.1");
  await m.remove("wmr-experimental@2.27-exp.1");
  assert.equal(packRef(await m.getActive()), "wmr-official@2.26");
  await assert.rejects(() => m.remove("wmr-official@2.26"), /bundled pack cannot be removed/);
});

test("saved armies stay pinned to the pack they were built with", async () => {
  const srv = await server([official227, experimental]);
  const { m } = manager(srv);
  const list: ArmyList = {
    armyId: "empire",
    pack: "wmr-official@2.26",
    size: 1000,
    name: "Old army",
    entries: [{ unit: "char-general" }, { unit: "unit-halberdiers" }, { unit: "unit-halberdiers" }, { unit: "unit-crossbowmen" }, { unit: "unit-crossbowmen" }, { unit: "unit-knights" }],
  };
  // nainstalovat a aktivovat novou verzi – stará armáda se pořád počítá podle staré
  const { available } = await m.checkForUpdates();
  await m.install(available.find((e) => e.id === "wmr-experimental")!);
  await m.activate("wmr-experimental@2.27-exp.1");
  const r = await m.resolve(list);
  assert.equal(r.exact, true);
  assert.equal(packRef(r.pack), "wmr-official@2.26");
  assert.deepEqual(validateArmy(r.def!, list), []);
});

test("army pinned to a pack that is not installed falls back to the active pack and says so", async () => {
  const list = decodeArmy("WMR1:empire:wmr-official@9.99:1000:Friend:char-general,unit-halberdiers*2,unit-crossbowmen*2");
  const r = resolveArmy(list, [BUNDLED_PACK], BUNDLED_PACK);
  assert.equal(r.exact, false);
  assert.equal(r.wanted, "wmr-official@9.99");
  assert.ok(r.def); // dá se zobrazit a zvalidovat podle aktivního balíčku
  assert.equal(encodeArmy(list).split(":")[2], "wmr-official@9.99"); // připnutí se při sdílení neztratí
});
