import { test } from "node:test";
import assert from "node:assert/strict";
import { DriveClient, DriveError, parseBackup, syncWithDrive } from "../src/index.ts";
import type { ArmyList, ArmyState, FetchLike, SyncArmy } from "../src/index.ts";

const base: ArmyList = {
  armyId: "empire",
  rules: "wmr-rules@2.1.0",
  armies: "wmr-armies@2.26",
  createdAt: "2026-12-01T10:00:00Z",
  size: 1000,
  name: "Empire",
  entries: [{ unit: "char-general" }],
};
const army = (uid: string, patch: Partial<ArmyList> = {}): SyncArmy => ({ uid, list: { ...base, ...patch } });
const state = (armies: SyncArmy[], deleted: ArmyState["deleted"] = []): ArmyState => ({ armies, deleted });
const newUid = () => "uid-unused-0001";

/** Falešný Google Disk: jeden soubor v appDataFolder, počítá verze, umí simulovat cizí zápis a 401. */
function fakeDrive() {
  const drive = {
    file: null as { id: string; version: number; content: string } | null,
    calls: [] as string[],
    expireNextToken: false,
    /** Před dalším zápisem změní soubor „jiné zařízení“. */
    racingWrite: null as string | null,
  };
  let tokenNo = 0;
  const fetch: FetchLike = async (url, init = {}) => {
    const method = init.method ?? "GET";
    drive.calls.push(`${method} ${url.replace(/\?.*/, "")}`);
    const json = (status: number, body: unknown) => ({ ok: status < 400, status, text: async () => (typeof body === "string" ? body : JSON.stringify(body)) });
    if (drive.expireNextToken && init.headers?.Authorization === "Bearer t1") {
      drive.expireNextToken = false;
      return json(401, { error: "expired" });
    }
    const meta = () => ({ id: drive.file!.id, version: String(drive.file!.version) });
    if (method === "GET" && url.includes("/files?")) {
      assert.ok(url.includes("spaces=appDataFolder"));
      return json(200, { files: drive.file ? [meta()] : [] });
    }
    if (method === "GET" && url.includes("alt=media")) return json(200, drive.file!.content);
    if (method === "GET" && url.includes("/files/")) {
      if (drive.racingWrite) {
        drive.file!.content = drive.racingWrite;
        drive.file!.version++;
        drive.racingWrite = null;
      }
      return json(200, meta());
    }
    if (method === "POST") {
      const content = init.body!.split("\r\n").at(-3)!;
      assert.match(init.body!, /"parents":\["appDataFolder"\]/);
      drive.file = { id: "f1", version: 1, content };
      return json(200, meta());
    }
    if (method === "PATCH") {
      drive.file!.content = init.body!;
      drive.file!.version++;
      return json(200, meta());
    }
    return json(404, {});
  };
  const client = new DriveClient({ fetch, getToken: async () => `t${++tokenNo}` });
  return { drive, client };
}

test("first sync creates the file in appDataFolder", async () => {
  const { drive, client } = fakeDrive();
  const r = await syncWithDrive(client, state([army("aaaaaaaa-1")]), { newUid });
  assert.equal(r.uploaded, true);
  assert.deepEqual(
    parseBackup(drive.file!.content, newUid).armies.map((a) => a.uid),
    ["aaaaaaaa-1"],
  );
});

test("second device receives armies; nothing is uploaded when nothing changed", async () => {
  const { drive, client } = fakeDrive();
  await syncWithDrive(client, state([army("aaaaaaaa-1", { name: "Z webu" })]), { newUid });
  const phone = await syncWithDrive(client, state([]), { newUid });
  assert.deepEqual(phone.state.armies.map((a) => a.list.name), ["Z webu"]);
  assert.equal(phone.merge.added, 1);
  assert.equal(phone.uploaded, false);
  const before = drive.file!.version;
  const again = await syncWithDrive(client, phone.state, { newUid });
  assert.equal(again.uploaded, false);
  assert.equal(drive.file!.version, before);
});

test("deletion propagates through the file", async () => {
  const { client } = fakeDrive();
  await syncWithDrive(client, state([army("aaaaaaaa-1"), army("bbbbbbbb-2")]), { newUid });
  await syncWithDrive(client, state([army("bbbbbbbb-2")], [{ uid: "aaaaaaaa-1", deletedAt: "2026-12-07T10:00:00Z" }]), { newUid });
  const other = await syncWithDrive(client, state([army("aaaaaaaa-1"), army("bbbbbbbb-2")]), { newUid });
  assert.deepEqual(other.state.armies.map((a) => a.uid), ["bbbbbbbb-2"]);
  assert.equal(other.merge.removed, 1);
});

test("a concurrent write by another device is merged, not overwritten", async () => {
  const { drive, client } = fakeDrive();
  await syncWithDrive(client, state([army("aaaaaaaa-1")]), { newUid });
  const { client: otherClient, drive: otherDrive } = fakeDrive();
  otherDrive.file = drive.file && { ...drive.file };
  const other = await syncWithDrive(otherClient, state([army("cccccccc-3", { name: "Jiné zařízení" })]), { newUid });
  drive.racingWrite = otherDrive.file!.content;
  const r = await syncWithDrive(client, state([army("aaaaaaaa-1"), army("bbbbbbbb-2", { name: "Tady" })]), { newUid });
  assert.ok(other.uploaded);
  const names = parseBackup(drive.file!.content, newUid).armies.map((a) => a.uid).sort();
  assert.deepEqual(names, ["aaaaaaaa-1", "bbbbbbbb-2", "cccccccc-3"]);
  assert.equal(r.state.armies.length, 3);
});

test("an expired token is refreshed once", async () => {
  const { drive, client } = fakeDrive();
  drive.expireNextToken = true;
  const r = await syncWithDrive(client, state([army("aaaaaaaa-1")]), { newUid });
  assert.equal(r.uploaded, true);
});

test("errors carry the HTTP status", async () => {
  const client = new DriveClient({ fetch: async () => ({ ok: false, status: 403, text: async () => "{}" }), getToken: async () => "t" });
  await assert.rejects(syncWithDrive(client, state([]), { newUid }), (e: unknown) => e instanceof DriveError && e.auth);
});
