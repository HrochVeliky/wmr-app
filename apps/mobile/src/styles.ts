import { StyleSheet } from "react-native";

// Sdílené styly všech obrazovek a komponent.
export const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#fff" },
  scroll: { padding: 16, gap: 8 },
  h1: { fontSize: 24, fontWeight: "700" },
  h2: { fontSize: 18, fontWeight: "600", marginTop: 16 },
  muted: { color: "#666" },
  points: { fontSize: 20, fontWeight: "600" },
  ok: { color: "#1a7f37" },
  bad: { color: "#c62828" },
  warn: { backgroundColor: "#fff4d6", borderRadius: 8, padding: 10, gap: 8 },
  row: { flexDirection: "row", flexWrap: "wrap", gap: 8, alignItems: "center" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10 },
  card: { borderWidth: 1, borderColor: "#ddd", borderRadius: 8, padding: 10, gap: 6 },
  cardTitle: { fontWeight: "600", flexGrow: 1 },
  chip: { borderWidth: 1, borderColor: "#999", borderRadius: 16, paddingHorizontal: 12, paddingVertical: 6 },
  chipActive: { backgroundColor: "#222", borderColor: "#222" },
  chipText: { color: "#222" },
  chipTextActive: { color: "#fff" },
  stat: { alignItems: "center", minWidth: 52, borderWidth: 1, borderColor: "#ddd", borderRadius: 6, paddingVertical: 4, paddingHorizontal: 6 },
  statLabel: { fontSize: 11, color: "#666" },
  statValue: { fontSize: 18, fontWeight: "700" },
  rule: { backgroundColor: "#f6f6f6", borderRadius: 6, padding: 8, gap: 2 },
  ruleTitle: { fontWeight: "600" },
});
