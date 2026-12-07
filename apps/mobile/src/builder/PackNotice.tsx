import { Text, View } from "react-native";
import type { DataPack, PackIndexEntry } from "@wmr/data";
import { packRef } from "@wmr/core";
import type { ArmyList, ResolvedArmy } from "@wmr/core";
import { Chip } from "../components/Chip.tsx";
import { s } from "../styles.ts";

// Upozornění, když armáda nepoužívá aktivní balíček dat (chybí, nebo je připnutá ke staršímu).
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
  active: DataPack;
  available: PackIndexEntry[];
  onInstall: (e: PackIndexEntry) => void;
  onCheckUpdates: () => void;
  onMoveToActive: () => void;
}) {
  const wantedAvailable = available.find((e) => packRef(e) === resolved.wanted);
  return (
    <>
      {!resolved.exact && (
        <View style={s.warn}>
          <Text>
            This army was built with {resolved.wanted}, which is not installed. It is shown with {packRef(resolved.pack)}, so the numbers may differ.
          </Text>
          {wantedAvailable ? <Chip label={`Download ${resolved.wanted}`} onPress={() => onInstall(wantedAvailable)} /> : <Chip label="Check for data updates" onPress={onCheckUpdates} />}
        </View>
      )}
      {resolved.exact && current.pack !== packRef(active) && (
        <View style={s.row}>
          <Text style={s.muted}>Pinned to {current.pack}.</Text>
          <Chip label={`Move to ${packRef(active)}`} onPress={onMoveToActive} />
        </View>
      )}
    </>
  );
}
