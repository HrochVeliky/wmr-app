import { Text, View } from "react-native";
import type { ItemCard } from "@wmr/core";
import { s } from "../styles.ts";
import { RuleBlock } from "./RuleBlock.tsx";

export function ItemBlock({ item }: { item: ItemCard }) {
  return (
    <View style={s.card}>
      <Text style={s.cardTitle}>
        {item.name}
        {item.grade ? ` (${item.grade})` : ""} · {item.points} pts
      </Text>
      <Text style={s.muted}>
        {item.kind === "upgrade" ? "Army upgrade" : `Magic ${item.kind}`} · {item.carriedBy.join(", ")}
        {item.attacks ? ` · attacks ${item.attacks}` : ""}
        {item.pageLabel ? ` · book ${item.pageLabel}` : ""}
      </Text>
      {item.summary ? <Text>{item.summary}</Text> : null}
      {item.rules.map((r) => (
        <RuleBlock key={r.id} label={r.label} summary={r.summary} pageLabel={r.pageLabel} />
      ))}
    </View>
  );
}
