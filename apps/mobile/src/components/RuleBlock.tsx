import { Text, View } from "react-native";
import { s } from "../styles.ts";

export function RuleBlock({ label, summary, pageLabel }: { label: string; summary: string; pageLabel?: string }) {
  return (
    <View style={s.rule}>
      <Text style={s.ruleTitle}>
        {label}
        {pageLabel ? `  (book ${pageLabel})` : ""}
      </Text>
      <Text>{summary}</Text>
    </View>
  );
}
