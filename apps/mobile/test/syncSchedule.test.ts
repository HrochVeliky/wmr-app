import { test } from "node:test";
import assert from "node:assert/strict";
import { IDLE_MS, MAX_WAIT_MS, MIN_INTERVAL_MS, nextSyncDelay } from "../src/sync/schedule.ts";

/** Simulace: změny v daných časech (ms), vrací časy synchronizací. */
function simulate(changes: number[], until: number): number[] {
  const runs: number[] = [];
  let lastRun = -Infinity;
  let firstPending: number | null = null;
  let due: number | null = null;
  const events = [...changes];
  for (let now = 0; now <= until; now += 100) {
    if (due !== null && now >= due) {
      runs.push(now);
      lastRun = now;
      firstPending = null;
      due = null;
    }
    while (events.length && events[0]! <= now) {
      events.shift();
      firstPending ??= now;
      due = now + nextSyncDelay(now, lastRun, firstPending);
    }
  }
  return runs;
}

test("a single change syncs after the idle time", () => {
  assert.deepEqual(simulate([0], 20_000), [IDLE_MS]);
});

test("syncs are at least 10 s apart", () => {
  const runs = simulate([0, 4_000, 5_000, 6_000], 40_000);
  for (let i = 1; i < runs.length; i++) assert.ok(runs[i]! - runs[i - 1]! >= MIN_INTERVAL_MS, `${runs}`);
  assert.equal(runs.length, 2);
});

test("continuous editing still syncs within the max wait", () => {
  const changes = Array.from({ length: 60 }, (_, i) => i * 1_000);
  const runs = simulate(changes, 90_000);
  assert.ok(runs[0]! <= MAX_WAIT_MS, `${runs}`);
  for (let i = 1; i < runs.length; i++) assert.ok(runs[i]! - runs[i - 1]! >= MIN_INTERVAL_MS, `${runs}`);
  assert.ok(runs.length <= 9, `${runs.length} syncs in 90 s`);
});
