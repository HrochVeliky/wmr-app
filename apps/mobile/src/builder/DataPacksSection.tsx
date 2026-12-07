import { Text, TextInput, View } from "react-native";
import { BUNDLED_PACK } from "@wmr/data";
import type { DataPack } from "@wmr/data";
import { packRef } from "@wmr/core";
import { Chip } from "../components/Chip.tsx";
import type { DataPacks } from "../hooks/useDataPacks.ts";
import { s } from "../styles.ts";

// Správa datových balíčků: nainstalované, aktualizace, vlastní balíček z JSON.
export function DataPacksSection({
  packs,
  onActivate,
  packText,
  setPackText,
}: {
  packs: DataPacks;
  onActivate: (p: DataPack) => void;
  packText: string;
  setPackText: (text: string) => void;
}) {
  const { installed, active, available, incompatible } = packs;
  return (
    <>
      <Text style={s.h2}>Data packs</Text>
      <Text style={s.muted}>Armies are pinned to the data version they were built with. Switching data never changes saved armies.</Text>
      {installed.map((p) => {
        const ref = packRef(p);
        const isActive = ref === packRef(active);
        return (
          <View key={ref} style={s.card}>
            <Text style={s.cardTitle}>
              {p.name} {isActive ? "· active" : ""}
            </Text>
            <Text style={s.muted}>
              {ref} · {p.channel}
              {p === BUNDLED_PACK ? " · bundled" : ""} · {p.armies.length} armies
            </Text>
            <View style={s.row}>
              {!isActive && <Chip label="Use" onPress={() => onActivate(p)} />}
              {p !== BUNDLED_PACK && <Chip label="Remove" onPress={() => packs.remove(p)} />}
            </View>
          </View>
        );
      })}
      <Chip label="Check for data updates" onPress={packs.checkUpdates} />
      {available.map((e) => (
        <View key={packRef(e)} style={s.card}>
          <Text style={s.cardTitle}>{e.name}</Text>
          <Text style={s.muted}>
            {packRef(e)} · {e.channel} · {Math.round(e.bytes / 1024)} kB
          </Text>
          <Chip label="Download" onPress={() => packs.install(e)} />
        </View>
      ))}
      {incompatible > 0 && <Text style={s.muted}>{incompatible} data pack(s) need a newer version of the app.</Text>}
      <TextInput style={[s.input, { minHeight: 60 }]} multiline placeholder="Advanced: paste a custom data pack (JSON) from the community" value={packText} onChangeText={setPackText} />
      <Chip label="Import custom pack" onPress={() => packs.importPack(packText, () => setPackText(""))} />
    </>
  );
}
