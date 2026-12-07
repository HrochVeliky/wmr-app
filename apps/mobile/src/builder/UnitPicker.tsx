import { Text, View } from "react-native";
import type { ArmyDefinition } from "@wmr/data";
import type { ArmyList } from "@wmr/core";
import { Chip } from "../components/Chip.tsx";
import { s } from "../styles.ts";
import { addEntry } from "./edits.ts";

// Přidání jednotky nebo postavy do armády (jízdní zvířata a doplňky se přidávají u konkrétní jednotky).
export function UnitPicker({ current, update, def }: { current: ArmyList; update: (patch: Partial<ArmyList>) => void; def: ArmyDefinition }) {
  const hosts = def.units.filter((u) => u.kind === "troop" || u.kind === "character");
  return (
    <>
      <Text style={s.h2}>Add unit</Text>
      <View style={s.row}>
        {hosts.map((u) => (
          <Chip key={u.id} label={`${u.name} ${u.points}`} onPress={() => update(addEntry(current, u))} />
        ))}
      </View>
    </>
  );
}
