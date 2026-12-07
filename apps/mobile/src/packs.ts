import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Crypto from "expo-crypto";
import { BUNDLED_ARMIES, BUNDLED_RULES } from "@wmr/data";
import type { DataPack } from "@wmr/data";
import { PackManager, packRef } from "@wmr/core";
import type { PackStore } from "@wmr/core";
import { PACK_INDEX_URL } from "./config.ts";

/**
 * Stažené balíčky žijí v zařízení (offline). Každý balíček je v samostatném záznamu,
 * aby jeden velký balíček nepřekročil limit velikosti záznamu v AsyncStorage.
 * Klíče mají v3 (balíčky rozdělené na rules a armies). Balíčky starého formátu (jeden společný balíček)
 * pod staršími klíči appka nečte ani nepřevádí.
 */
const REFS_KEY = "wmr.packs.v3.refs";
const activeKey = (type: string) => `wmr.packs.v3.active.${type}`;
const packKey = (ref: string) => `wmr.pack.v3.${ref}`;

async function readRefs(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(REFS_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

const store: PackStore = {
  async list() {
    const out: DataPack[] = [];
    for (const ref of await readRefs()) {
      try {
        const raw = await AsyncStorage.getItem(packKey(ref));
        if (raw) out.push(JSON.parse(raw) as DataPack);
      } catch {
        // poškozený záznam přeskočíme – ostatní balíčky zůstanou použitelné
      }
    }
    return out;
  },
  async put(pack) {
    const ref = packRef(pack);
    await AsyncStorage.setItem(packKey(ref), JSON.stringify(pack));
    const refs = await readRefs();
    if (!refs.includes(ref)) await AsyncStorage.setItem(REFS_KEY, JSON.stringify([...refs, ref]));
  },
  async remove(ref) {
    await AsyncStorage.removeItem(packKey(ref));
    await AsyncStorage.setItem(REFS_KEY, JSON.stringify((await readRefs()).filter((r) => r !== ref)));
  },
  async getActive(type) {
    return AsyncStorage.getItem(activeKey(type));
  },
  async setActive(type, ref) {
    await AsyncStorage.setItem(activeKey(type), ref);
  },
};

export const packManager = new PackManager({
  bundled: { rules: BUNDLED_RULES, armies: BUNDLED_ARMIES },
  store,
  indexUrl: PACK_INDEX_URL,
  fetchText: async (url) => {
    // Žádné vlastní hlavičky: v prohlížeči by vyvolaly CORS preflight, který GitHub Pages nepodporuje.
    // `cache: "no-cache"` jen vynutí revalidaci a preflight nevyvolá. CDN GitHub Pages ale soubory drží až 10 minut
    // a na revalidaci prohlížeče může vrátit starý index, takže kontrola aktualizací hned po publikaci nic nenašla.
    // Parametr v adrese obejde mezipaměť CDN i prohlížeče (balíčky mají verzi v názvu a ověřuje se jejich otisk).
    const fresh = `${url}${url.includes("?") ? "&" : "?"}t=${Date.now()}`;
    let res: Response;
    try {
      res = await fetch(fresh, { cache: "no-cache" });
    } catch {
      throw new Error(`Network error while fetching ${url} (offline, or blocked by the browser)`);
    }
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return res.text();
  },
  sha256: (text) => Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, text),
});
