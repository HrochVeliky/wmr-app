import { useMemo } from "react";
import { SafeAreaView, ScrollView, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import type { ArmyDefinition } from "@wmr/data";
import { armyReference, packRef } from "@wmr/core";
import type { ArmyList, PackExtras, ResolvedArmy } from "@wmr/core";
import { Chip } from "../components/Chip.tsx";
import { ItemBlock } from "../components/ItemBlock.tsx";
import { RuleBlock } from "../components/RuleBlock.tsx";
import { StatCard } from "../components/StatCard.tsx";
import { s } from "../styles.ts";

// Rychlý přehled statistik a pravidel armády během hry.
export function PlayScreen({
  current,
  def,
  resolved,
  ctx,
  points,
  onBack,
}: {
  current: ArmyList;
  def: ArmyDefinition;
  resolved: ResolvedArmy;
  ctx: PackExtras;
  points: number;
  onBack: () => void;
}) {
  const reference = useMemo(() => armyReference(def, current, ctx), [def, current, ctx]);
  return (
    <SafeAreaView style={s.root}>
      <StatusBar style="auto" />
      <ScrollView contentContainerStyle={s.scroll}>
        <View style={s.row}>
          <Text style={[s.h1, { flexGrow: 1 }]}>{current.name}</Text>
          <Chip label="← Back to builder" onPress={onBack} />
        </View>
        <Text style={s.muted}>
          {def.name} · {points}/{current.size} pts · {packRef(resolved.armies)} + {packRef(resolved.rules)} · works offline
        </Text>
        {reference.cards.length === 0 && <Text style={s.muted}>Add some units in the builder first.</Text>}
        {reference.cards.map((c) => (
          <StatCard key={c.id} card={c} />
        ))}
        {reference.items.length > 0 && <Text style={s.h2}>Items</Text>}
        {reference.items.map((it) => (
          <ItemBlock key={it.id} item={it} />
        ))}
        {reference.armyRules.length > 0 && <Text style={s.h2}>Army rules</Text>}
        {reference.armyRules.map((r) => (
          <RuleBlock key={r.id} label={r.label} summary={r.summary} pageLabel={r.pageLabel} />
        ))}
        <Text style={s.muted}>Summaries are in our own words; the book is the authority. “p.” is the printed page number.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
