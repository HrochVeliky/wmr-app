import { Text, View } from "react-native";
import type { ArmyDefinition, DataPack } from "@wmr/data";
import type { ArmyList } from "@wmr/core";
import { Chip } from "../components/Chip.tsx";
import { s } from "../styles.ts";
import { toggleRegiment } from "./edits.ts";

// Výběr Regiments of Renown, které si armáda smí najmout (Allies Table).
export function RegimentsPicker({
  current,
  update,
  def,
  pack,
}: {
  current: ArmyList;
  update: (patch: Partial<ArmyList>) => void;
  def: ArmyDefinition;
  pack: DataPack;
}) {
  const regimentsDef = pack.regiments;
  const hireable = (regimentsDef?.units ?? []).filter((r) => r.alliedWith.includes(def.id));
  if (hireable.length === 0) return null;
  return (
    <>
      <Text style={s.h2}>Regiments of Renown ({current.regiments?.length ?? 0})</Text>
      <Text style={s.muted}>
        Hire up to {regimentsDef!.maxPerThousand} per full 1000 points. Only regiments your army may hire are listed (Allies Table).
      </Text>
      <View style={s.row}>
        {hireable.map((r) => (
          <Chip key={r.id} label={`${r.name} ${r.points}`} active={current.regiments?.includes(r.id)} onPress={() => update(toggleRegiment(current, r.id))} />
        ))}
      </View>
    </>
  );
}
