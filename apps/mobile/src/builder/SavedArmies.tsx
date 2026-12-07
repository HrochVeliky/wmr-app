import { Pressable, Text } from "react-native";
import type { ArmyList } from "@wmr/core";
import { s } from "../styles.ts";
import { formatDate } from "../util.ts";

export function SavedArmies({ saved, onOpen }: { saved: ArmyList[]; onOpen: (army: ArmyList) => void }) {
  return (
    <>
      <Text style={s.h2}>Saved armies ({saved.length})</Text>
      {saved.map((a, i) => (
        <Pressable key={i} onPress={() => onOpen(a)} style={s.card}>
          <Text style={s.cardTitle}>{a.name}</Text>
          <Text style={s.muted}>
            {a.armyId} · {a.size} pts · {a.entries.length} units · created {formatDate(a.createdAt)}
            {a.importedAt ? ` · imported ${formatDate(a.importedAt)}` : ""}
          </Text>
          <Text style={s.muted}>
            {a.armies} + {a.rules}
          </Text>
        </Pressable>
      ))}
    </>
  );
}
