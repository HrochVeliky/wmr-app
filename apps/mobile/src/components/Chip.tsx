import { Pressable, Text } from "react-native";
import { s } from "../styles.ts";

export function Chip({ label, onPress, active }: { label: string; onPress?: () => void; active?: boolean }) {
  return (
    <Pressable onPress={onPress} style={[s.chip, active && s.chipActive]}>
      <Text style={active ? s.chipTextActive : s.chipText}>{label}</Text>
    </Pressable>
  );
}
