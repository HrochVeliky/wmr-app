import { Text, View } from "react-native";
import type { PackIndexEntry } from "@wmr/data";
import { packRef } from "@wmr/core";
import type { ActivePacks, ArmyList, ResolvedArmy } from "@wmr/core";
import { Chip } from "../components/Chip.tsx";
import { s } from "../styles.ts";

// Upozornění, když armáda nepoužívá aktivní balíčky dat (chybí, nebo je připnutá ke starším),
// a když balíček armád neuvádí kompatibilitu s použitými pravidly.
export function PackNotice({
  current,
  resolved,
  active,
  available,
  onInstall,
  onCheckUpdates,
  onMoveToActive,
}: {
  current: ArmyList;
  resolved: ResolvedArmy;
  active: ActivePacks;
  available: PackIndexEntry[];
  onInstall: (e: PackIndexEntry) => void;
  onCheckUpdates: () => void;
  onMoveToActive: () => void;
}) {
  const missing = [
    ...(resolved.armiesExact ? [] : [{ wanted: resolved.wanted.armies, used: packRef(resolved.armies) }]),
    ...(resolved.rulesExact ? [] : [{ wanted: resolved.wanted.rules, used: packRef(resolved.rules) }]),
  ];
  const pinnedElsewhere = resolved.exact && (current.armies !== packRef(active.armies) || current.rules !== packRef(active.rules));
  return (
    <>
      {missing.map(({ wanted, used }) => {
        const downloadable = available.find((e) => packRef(e) === wanted);
        return (
          <View key={wanted} style={s.warn}>
            <Text>
              This army was built with {wanted}, which is not installed. It is shown with {used}, so the numbers may differ.
            </Text>
            {downloadable ? <Chip label={`Download ${wanted}`} onPress={() => onInstall(downloadable)} /> : <Chip label="Check for data updates" onPress={onCheckUpdates} />}
          </View>
        );
      })}
      {!resolved.compatible && (
        <View style={s.warn}>
          <Text>
            {packRef(resolved.armies)} was written for {resolved.armies.rulesCompat.id} {resolved.armies.rulesCompat.versions.join(", ")}, not {packRef(resolved.rules)}. Some
            checks may not match the rules.
          </Text>
        </View>
      )}
      {pinnedElsewhere && (
        <View style={s.row}>
          <Text style={s.muted}>
            Pinned to {current.armies} + {current.rules}.
          </Text>
          <Chip label={`Move to ${packRef(active.armies)} + ${packRef(active.rules)}`} onPress={onMoveToActive} />
        </View>
      )}
    </>
  );
}
