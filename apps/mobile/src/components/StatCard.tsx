import { Text, View } from "react-native";
import type { UnitCard } from "@wmr/core";
import { s } from "../styles.ts";
import { RuleBlock } from "./RuleBlock.tsx";

export function StatCard({ card }: { card: UnitCard }) {
  const cells: [string, string][] = [
    ["Attacks", card.attacks],
    ["Hits", card.hits],
    ["Armour", card.armour],
    ["Command", card.command],
    ["Size", card.unitSize],
    ["Points", String(card.points)],
  ];
  return (
    <View style={s.card}>
      <Text style={s.cardTitle}>
        {card.name}
        {card.count > 1 ? ` ×${card.count}` : ""}
        {card.regiment ? " (Regiment of Renown)" : ""}
      </Text>
      <Text style={s.muted}>{card.type}</Text>
      <View style={s.row}>
        {cells.map(([k, v]) => (
          <View key={k} style={s.stat}>
            <Text style={s.statLabel}>{k}</Text>
            <Text style={s.statValue}>{v}</Text>
          </View>
        ))}
      </View>
      {card.rules.map((r) => (
        <RuleBlock key={r.id} label={r.label} summary={r.summary} pageLabel={r.pageLabel} />
      ))}
    </View>
  );
}
