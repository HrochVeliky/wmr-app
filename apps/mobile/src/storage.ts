import AsyncStorage from "@react-native-async-storage/async-storage";
import { decodeArmy, encodeArmy, isTimestamp } from "@wmr/core";
import type { ArmyList } from "@wmr/core";

/**
 * Lokální úložiště armád – funguje plně offline.
 * Každá armáda je uložená jako sdílecí kód (WMR2: nese balíčky pravidel a armád a datum vytvoření)
 * plus datum poslední úpravy, které se v kódu nesdílí. Starý formát (wmr.armies.v1, kódy WMR1) se nepřevádí.
 */
const KEY = "wmr.armies.v2";

interface StoredArmy {
  code: string;
  updatedAt?: string;
}

function fromStored(s: StoredArmy): ArmyList {
  const list = decodeArmy(s.code);
  return s.updatedAt && isTimestamp(s.updatedAt) ? { ...list, updatedAt: s.updatedAt } : list;
}

const toStored = (a: ArmyList): StoredArmy => ({ code: encodeArmy(a), ...(a.updatedAt ? { updatedAt: a.updatedAt } : {}) });

/** Rozparsuje záznamy; poškozený záznam přeskočí, ostatní nepřijdou o data. */
function decodeAll<T>(items: T[], decode: (item: T) => ArmyList): ArmyList[] {
  return items.flatMap((item) => {
    try {
      return [decode(item)];
    } catch {
      return [];
    }
  });
}

export async function loadArmies(): Promise<ArmyList[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? decodeAll(JSON.parse(raw) as StoredArmy[], fromStored) : [];
  } catch {
    return [];
  }
}

export async function saveArmies(armies: ArmyList[]): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(armies.map(toStored)));
}

/** Záloha všech armád = jeden text, jeden kód na řádek (datum vytvoření je v kódu). */
export function exportBackup(armies: ArmyList[]): string {
  return armies.map(encodeArmy).join("\n");
}

/** Import zálohy nebo jediného kódu WMR2; nevalidní řádky se vrátí jako chyby. */
export function importBackup(text: string): { armies: ArmyList[]; errors: string[] } {
  const armies: ArmyList[] = [];
  const errors: string[] = [];
  for (const line of text.split(/\s*\n\s*/).filter((l) => l.trim())) {
    try {
      armies.push(decodeArmy(line));
    } catch (e) {
      errors.push(`${line.slice(0, 40)}… (${(e as Error).message})`);
    }
  }
  return { armies, errors };
}
