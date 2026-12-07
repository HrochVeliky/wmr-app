import { View } from "react-native";
import type { ArmyList, eligibleItems } from "@wmr/core";
import { s } from "../styles.ts";
import { Chip } from "./Chip.tsx";

export function EntryItems({
  entry,
  options,
  names,
  open,
  onToggleOpen,
  onToggleItem,
}: {
  entry: ArmyList["entries"][number];
  options: ReturnType<typeof eligibleItems>;
  names: Map<string, string>;
  open: boolean;
  onToggleOpen: () => void;
  onToggleItem: (id: string) => void;
}) {
  const selected = entry.items ?? [];
  return (
    <View style={s.row}>
      {selected.map((id) => {
        const opt = options.find((o) => o.item.id === id);
        const label = `${names.get(id) ?? id}${opt ? ` +${opt.fit.points}${opt.fit.variant ? ` (${opt.fit.variant})` : ""}` : ""}`;
        return <Chip key={id} label={label} active onPress={() => onToggleItem(id)} />;
      })}
      {options.length > 0 && <Chip label={open ? "Items ▴" : "Items ▾"} onPress={onToggleOpen} />}
      {open &&
        options
          .filter((o) => !selected.includes(o.item.id))
          .map(({ item, fit }) => (
            <Chip key={item.id} label={`${item.name} +${fit.points}${fit.variant ? ` (${fit.variant})` : ""}`} onPress={() => onToggleItem(item.id)} />
          ))}
    </View>
  );
}
