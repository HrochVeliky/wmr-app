/**
 * Plánování automatické synchronizace (šetrnost k síti a API Disku):
 * po změně se čeká, až uživatel IDLE_MS nic nemění; mezi dvěma synchronizacemi je aspoň
 * MIN_INTERVAL_MS; při souvislých úpravách se synchronizuje nejpozději MAX_WAIT_MS po první změně.
 */
export const IDLE_MS = 3_000;
export const MIN_INTERVAL_MS = 10_000;
export const MAX_WAIT_MS = 30_000;

/** Za kolik ms spustit synchronizaci po změně v čase `now`. */
export function nextSyncDelay(now: number, lastRunAt: number, firstPendingAt: number): number {
  const earliest = lastRunAt + MIN_INTERVAL_MS - now;
  const deadline = firstPendingAt + MAX_WAIT_MS - now;
  return Math.max(0, earliest, Math.min(IDLE_MS, deadline));
}
