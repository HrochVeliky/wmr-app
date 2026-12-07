/**
 * Plánování automatické synchronizace po změně (šetrnost k síti a API Disku):
 * po každé změně se čeká IDLE_MS; přijde-li další změna, čekání začíná znovu.
 * Při souvislých úpravách se synchronizuje nejpozději MAX_WAIT_MS po první neodeslané změně.
 * Odchod z detailu armády nebo z appky posílá neodeslané změny hned (viz useDriveSync.flush).
 * Popis celé logiky: docs/sync-logic.md.
 */
export const IDLE_MS = 10_000;
export const MAX_WAIT_MS = 60_000;

/** Za kolik ms spustit synchronizaci po změně v čase `now` (`firstPendingAt` = první neodeslaná změna). */
export function nextSyncDelay(now: number, firstPendingAt: number): number {
  return Math.max(0, Math.min(IDLE_MS, firstPendingAt + MAX_WAIT_MS - now));
}
