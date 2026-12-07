import { Text, TextInput, View } from "react-native";
import type { ArmyDefinition, DataPack, Unit } from "@wmr/data";
import { canAttach, eligibleItems, entryPoints, isGeneralItem } from "@wmr/core";
import type { ArmyList, Issue } from "@wmr/core";
import { Chip } from "../components/Chip.tsx";
import { EntryItems } from "../components/EntryItems.tsx";
import { s } from "../styles.ts";
import { SIZES } from "../util.ts";
import { removeEntry, toggleExtra, toggleItem } from "./edits.ts";

// Hlavička armády (jméno, armáda, velikost, body, chyby) a seznam jejích jednotek.
export function ArmyEditor({
  current,
  update,
  def,
  pack,
  points,
  issues,
  itemsOpen,
  setItemsOpen,
}: {
  current: ArmyList;
  update: (patch: Partial<ArmyList>) => void;
  def: ArmyDefinition;
  pack: DataPack;
  points: number;
  issues: Issue[];
  itemsOpen: number | null;
  setItemsOpen: (index: number | null) => void;
}) {
  // Obecný předmět smí být v armádě jen jednou a nositel smí mít jen jeden obecný předmět (armádní předměty mají vlastní pravidla).
  const usedElsewhere = (index: number, itemId: string) => current.entries.some((e, j) => j !== index && e.items?.includes(itemId));
  const generalIds = new Set((pack.items?.items ?? []).filter((i) => isGeneralItem(def, i)).map((i) => i.id));
  const offerItem = (index: number, itemId: string) => {
    const entry = current.entries[index]!;
    if (entry.items?.includes(itemId)) return true;
    if (!generalIds.has(itemId)) return true;
    return !usedElsewhere(index, itemId) && !(entry.items ?? []).some((x) => generalIds.has(x));
  };
  // Názvy předmětů pro štítky.
  const itemNames = new Map([...(def.items ?? []), ...(pack.items?.items ?? [])].map((i) => [i.id, i.name]));
  const extrasFor = (host: Unit) => def.units.filter((u) => (u.kind === "mount" || u.kind === "addon") && canAttach(u, host));

  return (
    <>
      <TextInput style={s.input} value={current.name} onChangeText={(name) => update({ name })} />
      <View style={s.row}>
        {pack.armies.map((a) => (
          <Chip key={a.id} label={a.name} active={a.id === current.armyId} onPress={() => update({ armyId: a.id, entries: [], regiments: [] })} />
        ))}
      </View>
      <View style={s.row}>
        {SIZES.map((sz) => (
          <Chip key={sz} label={`${sz}`} active={current.size === sz} onPress={() => update({ size: sz })} />
        ))}
      </View>

      <Text style={[s.points, points > current.size && s.bad]}>
        {points} / {current.size} pts
      </Text>
      {issues.map((i, k) => (
        <Text key={k} style={s.bad}>
          • {i.message}
        </Text>
      ))}
      {issues.length === 0 && current.entries.length > 0 && <Text style={s.ok}>✓ Army is valid</Text>}

      <Text style={s.h2}>Army</Text>
      {current.entries.map((e, i) => {
        const host = def.units.find((u) => u.id === e.unit);
        return (
          <View key={i} style={s.card}>
            <View style={s.row}>
              <Text style={s.cardTitle}>{host?.name ?? e.unit}</Text>
              <Text style={s.muted}>{entryPoints(def, e, pack)} pts</Text>
              <Chip label="✕" onPress={() => update(removeEntry(current, i))} />
            </View>
            <View style={s.row}>
              {host &&
                extrasFor(host).map((x) => (
                  <Chip key={x.id} label={`${x.name} +${x.points}`} active={e.extras?.includes(x.id)} onPress={() => update(toggleExtra(current, i, x))} />
                ))}
            </View>
            <EntryItems
              entry={e}
              options={eligibleItems(def, pack, e).filter(({ item }) => offerItem(i, item.id))}
              names={itemNames}
              open={itemsOpen === i}
              onToggleOpen={() => setItemsOpen(itemsOpen === i ? null : i)}
              onToggleItem={(id) => update(toggleItem(current, i, id))}
            />
          </View>
        );
      })}
    </>
  );
}
