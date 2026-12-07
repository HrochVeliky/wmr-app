import { Text, TextInput, View } from "react-native";
import { BUNDLED_ARMIES, BUNDLED_RULES } from "@wmr/data";
import type { DataPack, PackType } from "@wmr/data";
import { packRef } from "@wmr/core";
import { Chip } from "../components/Chip.tsx";
import type { DataPacks } from "../hooks/useDataPacks.ts";
import { s } from "../styles.ts";

const BUNDLED_REFS = new Set([packRef(BUNDLED_RULES), packRef(BUNDLED_ARMIES)]);
const TITLES: Record<PackType, string> = { armies: "Armies", rules: "Rules" };

/** Krátký popis obsahu balíčku. */
const contents = (p: DataPack) => (p.type === "armies" ? `${p.armies.length} armies` : `${p.items.items.length} magic items`);

// Správa datových balíčků: pravidla a armády zvlášť, aktualizace, vlastní balíček z JSON.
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
      <Text style={s.muted}>
        Rules come from the rulebook, armies from the army book. Armies are pinned to the data versions they were built with. Switching data never changes saved armies.
      </Text>
      {(["armies", "rules"] as const).map((type) => (
        <View key={type}>
          <Text style={s.cardTitle}>{TITLES[type]}</Text>
          {installed
            .filter((p) => p.type === type)
            .map((p) => {
              const ref = packRef(p);
              const isActive = ref === packRef(active[type]);
              const bundled = BUNDLED_REFS.has(ref);
              return (
                <View key={ref} style={s.card}>
                  <Text style={s.cardTitle}>
                    {p.name} {isActive ? "· active" : ""}
                  </Text>
                  <Text style={s.muted}>
                    {ref} · {p.channel}
                    {bundled ? " · bundled" : ""} · {contents(p)}
                    {p.type === "armies" ? ` · for ${p.rulesCompat.id} ${p.rulesCompat.versions.join(", ")}` : ""}
                  </Text>
                  <View style={s.row}>
                    {!isActive && <Chip label="Use" onPress={() => onActivate(p)} />}
                    {!bundled && <Chip label="Remove" onPress={() => packs.remove(p)} />}
                  </View>
                </View>
              );
            })}
        </View>
      ))}
      <Chip label="Check for data updates" onPress={packs.checkUpdates} />
      {available.map((e) => (
        <View key={packRef(e)} style={s.card}>
          <Text style={s.cardTitle}>
            {TITLES[e.type]}: {e.name}
          </Text>
          <Text style={s.muted}>
            {packRef(e)} · {e.channel} · {Math.round(e.bytes / 1024)} kB
          </Text>
          <Chip label="Download" onPress={() => packs.install(e)} />
        </View>
      ))}
      {incompatible > 0 && <Text style={s.muted}>{incompatible} data pack(s) need a newer version of the app.</Text>}
      <TextInput
        style={[s.input, { minHeight: 60 }]}
        multiline
        placeholder="Advanced: paste a custom rules or armies pack (JSON) from the community"
        value={packText}
        onChangeText={setPackText}
      />
      <Chip label="Import custom pack" onPress={() => packs.importPack(packText, () => setPackText(""))} />
    </>
  );
}
