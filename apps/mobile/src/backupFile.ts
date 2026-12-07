import { Platform } from "react-native";
import { File, Paths } from "expo-file-system";
import * as Sharing from "expo-sharing";

/**
 * Soubor zálohy: na Androidu (iOS) se uloží do mezipaměti appky a otevře se systémové sdílení
 * (Uložit na Disk, Soubory, e-mail…); na webu se soubor stáhne prohlížečem.
 * Výběr souboru: systémový výběr na Androidu, dialog prohlížeče na webu.
 */
const isWeb = Platform.OS === "web";

/** Uloží text do souboru a nabídne ho uživateli. Vrací false, když sdílení v zařízení není k dispozici. */
export async function saveBackupFile(name: string, text: string, dialogTitle: string): Promise<boolean> {
  if (isWeb) {
    const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
    return true;
  }
  if (!(await Sharing.isAvailableAsync())) return false;
  const file = new File(Paths.cache, name);
  file.create({ overwrite: true });
  file.writeSync(text);
  await Sharing.shareAsync(file.uri, { mimeType: "application/json", dialogTitle, UTI: "public.json" });
  return true;
}

/** Nechá uživatele vybrat soubor a vrátí jeho text; null = zrušeno. */
export async function pickBackupFile(): Promise<string | null> {
  if (isWeb) return pickWeb();
  // Soubory .json z Disku nebo e-mailu mívají různé MIME typy, proto */*; obsah se ověří při importu.
  const picked = await File.pickFileAsync({ mimeTypes: "*/*" });
  if (picked.canceled) return null;
  return picked.result.text();
}

function pickWeb(): Promise<string | null> {
  return new Promise((resolve, reject) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json,application/json,text/plain";
    input.onchange = () => {
      const f = input.files?.[0];
      if (!f) resolve(null);
      else f.text().then(resolve, reject);
    };
    input.addEventListener("cancel", () => resolve(null));
    input.click();
  });
}
