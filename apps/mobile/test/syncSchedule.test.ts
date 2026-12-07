import { test } from "node:test";
import assert from "node:assert/strict";
import { IDLE_MS, MAX_WAIT_MS, nextSyncDelay } from "../src/sync/schedule.ts";

/** Simulace: změny v daných časech (ms), vrací časy synchronizací. */
function simulate(changes: number[], until: number): number[] {
  const runs: number[] = [];
  let firstPending: number | null = null;
  let due: number | null = null;
  const events = [...changes];
  for (let now = 0; now <= until; now += 100) {
    if (due !== null && now >= due) {
      runs.push(now);
      firstPending = null;
      due = null;
    }
    while (events.length && events[0]! <= now) {
      events.shift();
      firstPending ??= now;
      due = now + nextSyncDelay(now, firstPending);
    }
  }
  return runs;
}

test("a single change syncs after 10 s of quiet", () => {
  assert.deepEqual(simulate([0], 30_000), [IDLE_MS]);
});

test("each further change restarts the 10 s wait", () => {
  assert.deepEqual(simulate([0, 4_000, 9_000], 40_000), [19_000]);
});

test("a change after the wait starts a new round", () => {
  assert.deepEqual(simulate([0, 15_000], 40_000), [10_000, 25_000]);
});

test("continuous editing syncs at least once a minute", () => {
  const changes = Array.from({ length: 150 }, (_, i) => i * 1_000);
  const runs = simulate(changes, 160_000);
  assert.deepEqual(runs, [MAX_WAIT_MS, 2 * MAX_WAIT_MS, 159_000]);
});
