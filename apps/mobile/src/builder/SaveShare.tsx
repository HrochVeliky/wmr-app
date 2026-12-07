import { Share, Text, TextInput, View } from "react-native";
import { encodeArmy, nowTimestamp } from "@wmr/core";
import type { ArmyList } from "@wmr/core";
import { Chip } from "../components/Chip.tsx";
import { exportBackup, importBackup } from "../storage.ts";
import { s } from "../styles.ts";

// Uložení armády, kód pro sdílení, záloha všech armád a import.
export function SaveShare({
  current,
  saved,
  persist,
  setStatus,
  output,
  setOutput,
  importText,
  setImportText,
}: {
  current: ArmyList;
  saved: ArmyList[];
  persist: (list: ArmyList[]) => Promise<void>;
  setStatus: (status: string) => void;
  // Text, který si uživatel může zobrazit, zkopírovat nebo sdílet (kód armády / záloha).
  output: string;
  setOutput: (text: string) => void;
  importText: string;
  setImportText: (text: string) => void;
}) {
  const copyOutput = async () => {
    // Bez další závislosti: na webu schránka prohlížeče, v nativní appce se text dá označit dlouhým stiskem.
    const clipboard = (globalThis as { navigator?: { clipboard?: { writeText(t: string): Promise<void> } } }).navigator?.clipboard;
    if (clipboard) {
      await clipboard.writeText(output);
      setStatus("Copied to clipboard.");
    } else {
      setStatus("Long-press the text to select and copy it.");
    }
  };
  const saveCurrent = async () => {
    // Datum vytvoření zůstává, datum úpravy se při uložení obnoví.
    const stamped: ArmyList = { ...current, updatedAt: nowTimestamp() };
    await persist([...saved.filter((x) => x.name !== current.name), stamped]);
    setStatus(`Saved “${current.name}” (pinned to ${current.armies} + ${current.rules}).`);
  };
  const doImport = async () => {
    const { armies, errors } = importBackup(importText);
    if (armies.length) await persist([...saved, ...armies]);
    setImportText("");
    setStatus(`Imported ${armies.length}${errors.length ? `, ${errors.length} invalid` : ""}.`);
  };

  return (
    <>
      <Text style={s.h2}>Save & share</Text>
      <View style={s.row}>
        <Chip label="Save" onPress={saveCurrent} />
        <Chip label="Show code" onPress={() => setOutput(encodeArmy(current))} />
        <Chip label="Backup all" onPress={() => setOutput(exportBackup(saved))} />
      </View>
      {output ? (
        <View style={s.card}>
          <TextInput style={s.input} multiline editable={false} selectTextOnFocus value={output} />
          <View style={s.row}>
            <Chip label="Copy" onPress={copyOutput} />
            <Chip label="Share…" onPress={() => Share.share({ message: output })} />
            <Chip label="Close" onPress={() => setOutput("")} />
          </View>
        </View>
      ) : null}
      <TextInput style={[s.input, { minHeight: 60 }]} multiline placeholder="Paste a share code or backup here" value={importText} onChangeText={setImportText} />
      <Chip label="Import" onPress={doImport} />
    </>
  );
}
