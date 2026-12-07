import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Crypto from "expo-crypto";
import { createBackup, decodeArmy, encodeArmy, isTimestamp, isUid } from "@wmr/core";
import type { ArmyList, ArmyState, Tombstone } from "@wmr/core";

/**
 * Lokální úložiště armád – funguje plně offline.
 * Každá armáda je uložená jako sdílecí kód (WMR2: nese balíčky pravidel a armád a datum vytvoření)
 * plus metadata, která se v kódu nesdílí: id v zařízení, globální uid (stejné na všech zařízeních,
 * podle něj se slučují zálohy), datum poslední úpravy a datum importu.
 * Starý formát (wmr.armies.v1, kódy WMR1) se nepřevádí.
 */
const KEY = "wmr.armies.v2";
/** Záznamy o smazání armád (uid + čas) pro budoucí synchronizaci mezi zařízeními. */
const DELETED_KEY = "wmr.armies.deleted.v1";

/** Armáda uložená v zařízení; `id` je jen místní, `uid` globální (v kódu armády se nesdílí ani jedno). */
export interface SavedArmy {
  id: string;
  uid: string;
  list: ArmyList;
}

interface StoredArmy {
  /** Chybí u armád uložených před zavedením id; dostanou nové při načtení. */
  id?: string;
  /** Chybí u armád uložených před zavedením zálohy do souboru; dostanou nové při načtení. */
  uid?: string;
  code: string;
  updatedAt?: string;
  importedAt?: string;
}

/** Náhodné místní id (stačí pro rozlišení armád v jednom zařízení). */
export const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

/** Nové globální id armády (UUID v4). */
export const newUid = () => Crypto.randomUUID();

function fromStored(s: StoredArmy): SavedArmy {
  const list = decodeArmy(s.code);
  const valid = (t: string | undefined): t is string => t !== undefined && isTimestamp(t);
  return {
    id: s.id || newId(),
    uid: isUid(s.uid) ? s.uid : newUid(),
    list: {
      ...list,
      ...(valid(s.updatedAt) ? { updatedAt: s.updatedAt } : {}),
      ...(valid(s.importedAt) ? { importedAt: s.importedAt } : {}),
    },
  };
}

const toStored = ({ id, uid, list: a }: SavedArmy): StoredArmy => ({
  id,
  uid,
  code: encodeArmy(a),
  ...(a.updatedAt ? { updatedAt: a.updatedAt } : {}),
  ...(a.importedAt ? { importedAt: a.importedAt } : {}),
});

/** Rozparsuje záznamy; poškozený záznam přeskočí, ostatní nepřijdou o data. */
function decodeAll<T, R>(items: T[], decode: (item: T) => R): R[] {
  return items.flatMap((item) => {
    try {
      return [decode(item)];
    } catch {
      return [];
    }
  });
}

export async function loadArmies(): Promise<SavedArmy[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return [];
    const stored = JSON.parse(raw) as StoredArmy[];
    const armies = decodeAll(stored, fromStored);
    // Nově přidělená id hned uložíme, aby se armáda v příští záloze nehlásila pod jiným uid.
    if (stored.some((s) => !s.id || !isUid(s.uid))) await saveArmies(armies).catch(() => {});
    return armies;
  } catch {
    return [];
  }
}

export async function saveArmies(armies: SavedArmy[]): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(armies.map(toStored)));
}

export async function loadDeleted(): Promise<Tombstone[]> {
  try {
    const raw = await AsyncStorage.getItem(DELETED_KEY);
    const list = raw ? (JSON.parse(raw) as Tombstone[]) : [];
    return list.filter((d) => isUid(d?.uid) && typeof d.deletedAt === "string" && isTimestamp(d.deletedAt));
  } catch {
    return [];
  }
}

export async function saveDeleted(deleted: Tombstone[]): Promise<void> {
  await AsyncStorage.setItem(DELETED_KEY, JSON.stringify(deleted));
}

const BACKUP_KEY = "wmr.backup.v1";

/** Poslední záloha do souboru: kdy a jaké verze armád obsahovala (uid → čas poslední změny). */
export interface BackupRecord {
  at: string;
  armies: Record<string, string>;
}

export async function loadBackupRecord(): Promise<BackupRecord | null> {
  try {
    const raw = await AsyncStorage.getItem(BACKUP_KEY);
    const r = raw ? (JSON.parse(raw) as BackupRecord) : null;
    return r && typeof r.at === "string" && isTimestamp(r.at) && r.armies && typeof r.armies === "object" ? r : null;
  } catch {
    return null;
  }
}

export async function saveBackupRecord(r: BackupRecord): Promise<void> {
  await AsyncStorage.setItem(BACKUP_KEY, JSON.stringify(r));
}

/** Stav armád pro zálohu a slučování (@wmr/core). */
export const armyState = (armies: SavedArmy[], deleted: Tombstone[]): ArmyState => ({ armies: armies.map(({ uid, list }) => ({ uid, list })), deleted });

/** Záloha všech armád jako text souboru (JSON wmr-armies-backup); čitelná, ale kompaktní. */
export function backupText(armies: SavedArmy[], app?: string): string {
  return JSON.stringify(createBackup(armyState(armies, []), { app }), null, 1);
}

/** Název souboru zálohy s dnešním datem. */
export function backupFileName(date: Date = new Date()): string {
  return `wmr-armies-${date.toISOString().slice(0, 10)}.json`;
}
