import AsyncStorage from "@react-native-async-storage/async-storage";
import { decodeArmy, encodeArmy } from "@wmr/core";
import type { ArmyList } from "@wmr/core";

/**
 * Lokální úložiště armád – funguje plně offline.
 * Ukládáme sdílecí kódy (WMR1:...), takže zálohu a sdílení řeší stejný formát.
 */
const KEY = "wmr.armies.v1";

export async function loadArmies(): Promise<ArmyList[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return [];
    const codes = JSON.parse(raw) as string[];
    return codes.flatMap((c) => {
      try {
        return [decodeArmy(c)];
      } catch {
        return []; // poškozený záznam přeskočíme, ostatní nepřijdou o data
      }
    });
  } catch {
    return [];
  }
}

export async function saveArmies(armies: ArmyList[]): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(armies.map(encodeArmy)));
}

/** Záloha všech armád = jeden text, jeden kód na řádek. */
export function exportBackup(armies: ArmyList[]): string {
  return armies.map(encodeArmy).join("\n");
}

/** Import zálohy nebo jediného kódu; nevalidní řádky se vrátí jako chyby. */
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
