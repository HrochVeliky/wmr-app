import { test } from "node:test";
import assert from "node:assert/strict";
import { BackupError, createBackup, encodeArmy, mergeArmies, parseBackup } from "../src/index.ts";
import type { ArmyList, ArmyState, SyncArmy } from "../src/index.ts";

const base: ArmyList = {
  armyId: "empire",
  rules: "wmr-rules@2.1.0",
  armies: "wmr-armies@2.26",
  createdAt: "2026-12-01T10:00:00Z",
  size: 1000,
  name: "Empire",
  entries: [{ unit: "char-general" }, { unit: "unit-halberdiers" }],
};

const army = (uid: string, patch: Partial<ArmyList> = {}): SyncArmy => ({ uid, list: { ...base, ...patch } });
const state = (armies: SyncArmy[], deleted: ArmyState["deleted"] = []): ArmyState => ({ armies, deleted });
let n = 0;
const newUid = () => `uid-new-${String(++n).padStart(4, "0")}`;
const NOW = "2026-12-07T12:00:00Z";
const uids = (s: ArmyState) => s.armies.map((a) => a.uid).sort();

test("backup file round trip keeps uid, timestamps and content", () => {
  const s = state([army("aaaaaaaa-1", { name: "První", updatedAt: "2026-12-02T08:00:00Z", importedAt: "2026-12-01T11:00:00Z" }), army("bbbbbbbb-2")]);
  const file = createBackup(s, { now: NOW, app: "0.1.0" });
  assert.equal(file.format, "wmr-armies-backup");
  assert.equal(file.version, 1);
  assert.equal(file.deleted, undefined, "manual backup carries no tombstones");
  const parsed = parseBackup(JSON.stringify(file), newUid);
  assert.equal(parsed.legacy, false);
  assert.deepEqual(parsed.errors, []);
  assert.deepEqual(parsed.armies, s.armies);
});

test("sync file carries tombstones", () => {
  const s = state([army("aaaaaaaa-1")], [{ uid: "cccccccc-3", deletedAt: NOW }]);
  const parsed = parseBackup(JSON.stringify(createBackup(s, { includeDeleted: true })), newUid);
  assert.deepEqual(parsed.deleted, s.deleted);
});

test("legacy text backup: one WMR2 code per line, new uids, import date", () => {
  const code = encodeArmy(base);
  const parsed = parseBackup(`${code}\n\n  ${code}\nnonsense`, newUid, NOW);
  assert.equal(parsed.legacy, true);
  assert.equal(parsed.armies.length, 2);
  assert.notEqual(parsed.armies[0]!.uid, parsed.armies[1]!.uid);
  assert.equal(parsed.armies[0]!.list.importedAt, NOW);
  assert.equal(parsed.errors.length, 1);
});

test("invalid entries are skipped, unknown formats and newer versions rejected", () => {
  const file = {
    format: "wmr-armies-backup",
    version: 1,
    exportedAt: NOW,
    armies: [
      { uid: "aaaaaaaa-1", code: encodeArmy(base) },
      { uid: "aaaaaaaa-1", code: encodeArmy(base) },
      { uid: "x", code: encodeArmy(base) },
      { uid: "bbbbbbbb-2", code: "WMR2:broken" },
      { uid: "cccccccc-3", code: encodeArmy(base), updatedAt: "yesterday" },
    ],
  };
  const parsed = parseBackup(JSON.stringify(file), newUid);
  assert.deepEqual(uids(parsed), ["aaaaaaaa-1"]);
  assert.equal(parsed.errors.length, 4);
  assert.throws(() => parseBackup(JSON.stringify({ ...file, version: 2 }), newUid), BackupError);
  assert.throws(() => parseBackup(JSON.stringify({ format: "other" }), newUid), BackupError);
  assert.throws(() => parseBackup("{ not json", newUid), BackupError);
});

test("import adds new armies and keeps the newer version of each", () => {
  const local = state([army("aaaaaaaa-1", { name: "Local newer", updatedAt: "2026-12-05T00:00:00Z" }), army("bbbbbbbb-2", { name: "Local older", updatedAt: "2026-12-02T00:00:00Z" })]);
  const incoming = state([
    army("aaaaaaaa-1", { name: "Remote older", updatedAt: "2026-12-03T00:00:00Z" }),
    army("bbbbbbbb-2", { name: "Remote newer", updatedAt: "2026-12-04T00:00:00Z" }),
    army("cccccccc-3", { name: "New" }),
  ]);
  const r = mergeArmies(local, incoming, { mode: "import" });
  assert.deepEqual([r.added, r.updated, r.unchanged, r.removed], [1, 1, 1, 0]);
  const byUid = Object.fromEntries(r.state.armies.map((a) => [a.uid, a.list.name]));
  assert.deepEqual(byUid, { "aaaaaaaa-1": "Local newer", "bbbbbbbb-2": "Remote newer", "cccccccc-3": "New" });
  assert.equal(r.state.armies[0]!.uid, "cccccccc-3", "new armies come first");
  assert.equal(r.localChanged, true);
});

test("importing the same backup twice changes nothing", () => {
  const s = state([army("aaaaaaaa-1", { updatedAt: "2026-12-05T00:00:00Z" })]);
  const r = mergeArmies(s, s, { mode: "import" });
  assert.deepEqual([r.added, r.updated, r.unchanged], [0, 0, 1]);
  assert.equal(r.localChanged, false);
  assert.equal(r.incomingChanged, false);
});

test("import never deletes and restores an army deleted here", () => {
  const local = state([army("aaaaaaaa-1")], [{ uid: "bbbbbbbb-2", deletedAt: "2026-12-06T00:00:00Z" }]);
  const incoming = state([army("bbbbbbbb-2", { updatedAt: "2026-12-03T00:00:00Z" })], [{ uid: "aaaaaaaa-1", deletedAt: "2026-12-06T00:00:00Z" }]);
  const r = mergeArmies(local, incoming, { mode: "import", now: NOW });
  assert.deepEqual(uids(r.state), ["aaaaaaaa-1", "bbbbbbbb-2"]);
  assert.equal(r.state.armies.find((a) => a.uid === "bbbbbbbb-2")!.list.updatedAt, NOW);
  assert.deepEqual(r.state.deleted, []);
});

test("sync: a deletion wins over an older edit, a newer edit wins over a deletion", () => {
  const local = state([army("aaaaaaaa-1", { updatedAt: "2026-12-02T00:00:00Z" }), army("bbbbbbbb-2", { updatedAt: "2026-12-06T00:00:00Z" })]);
  const remote = state(
    [army("aaaaaaaa-1", { updatedAt: "2026-12-02T00:00:00Z" })],
    [
      { uid: "aaaaaaaa-1", deletedAt: "2026-12-04T00:00:00Z" },
      { uid: "bbbbbbbb-2", deletedAt: "2026-12-05T00:00:00Z" },
    ],
  );
  const r = mergeArmies(local, remote, { mode: "sync" });
  assert.deepEqual(uids(r.state), ["bbbbbbbb-2"]);
  assert.deepEqual(r.state.deleted, [{ uid: "aaaaaaaa-1", deletedAt: "2026-12-04T00:00:00Z" }]);
  assert.equal(r.removed, 1);
  assert.equal(r.localChanged, true);
  assert.equal(r.incomingChanged, true);
});

test("sync: a local deletion removes the army remotely", () => {
  const local = state([], [{ uid: "aaaaaaaa-1", deletedAt: "2026-12-06T00:00:00Z" }]);
  const remote = state([army("aaaaaaaa-1", { updatedAt: "2026-12-02T00:00:00Z" })]);
  const r = mergeArmies(local, remote, { mode: "sync" });
  assert.deepEqual(r.state.armies, []);
  assert.equal(r.localChanged, false);
  assert.equal(r.incomingChanged, true);
});

test("sync converges: merging both ways gives the same state", () => {
  const a = state([army("aaaaaaaa-1", { name: "A", updatedAt: "2026-12-03T00:00:00Z" }), army("bbbbbbbb-2", { name: "A only" })], [{ uid: "dddddddd-4", deletedAt: NOW }]);
  const b = state([army("aaaaaaaa-1", { name: "B", updatedAt: "2026-12-03T00:00:00Z" }), army("cccccccc-3", { name: "B only" }), army("dddddddd-4")]);
  const ab = mergeArmies(a, b, { mode: "sync" }).state;
  const ba = mergeArmies(b, a, { mode: "sync" }).state;
  const norm = (s: ArmyState) => JSON.stringify({ armies: [...s.armies].sort((x, y) => x.uid.localeCompare(y.uid)), deleted: s.deleted });
  assert.equal(norm(ab), norm(ba));
  assert.deepEqual(uids(ab), ["aaaaaaaa-1", "bbbbbbbb-2", "cccccccc-3"]);
  const again = mergeArmies(ab, ba, { mode: "sync" });
  assert.equal(again.localChanged, false);
  assert.equal(again.incomingChanged, false);
});
