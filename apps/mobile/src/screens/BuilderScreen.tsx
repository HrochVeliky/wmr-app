import { useMemo } from "react";
import { SafeAreaView, ScrollView, Text } from "react-native";
import { StatusBar } from "expo-status-bar";
import type { ArmyDefinition, DataPack } from "@wmr/data";
import { packRef, validateArmy } from "@wmr/core";
import type { ArmyList, PackExtras, ResolvedArmy } from "@wmr/core";
import { ArmyEditor } from "../builder/ArmyEditor.tsx";
import { DataPacksSection } from "../builder/DataPacksSection.tsx";
import { PackNotice } from "../builder/PackNotice.tsx";
import { RegimentsPicker } from "../builder/RegimentsPicker.tsx";
import { SaveShare } from "../builder/SaveShare.tsx";
import { SavedArmies } from "../builder/SavedArmies.tsx";
import { UnitPicker } from "../builder/UnitPicker.tsx";
import { Chip } from "../components/Chip.tsx";
import type { DataPacks } from "../hooks/useDataPacks.ts";
import { s } from "../styles.ts";

// Stav formulářů obrazovky sestavení. Drží ho App, aby přežil přepnutí na přehled pro hru a zpět.
export interface BuilderUiState {
  itemsOpen: number | null;
  setItemsOpen: (index: number | null) => void;
  output: string;
  setOutput: (text: string) => void;
  importText: string;
  setImportText: (text: string) => void;
  packText: string;
  setPackText: (text: string) => void;
}

// Sestavení armády, sdílení, správa dat a uložené armády.
export function BuilderScreen({
  current,
  setCurrent,
  update,
  resolved,
  def,
  ctx,
  points,
  packs,
  onActivate,
  saved,
  persist,
  status,
  setStatus,
  ui,
  onPlay,
}: {
  current: ArmyList;
  setCurrent: (army: ArmyList) => void;
  update: (patch: Partial<ArmyList>) => void;
  resolved: ResolvedArmy;
  def: ArmyDefinition;
  ctx: PackExtras;
  points: number;
  packs: DataPacks;
  onActivate: (p: DataPack) => void;
  saved: ArmyList[];
  persist: (list: ArmyList[]) => Promise<void>;
  status: string;
  setStatus: (status: string) => void;
  ui: BuilderUiState;
  onPlay: () => void;
}) {
  const { active } = packs;
  const issues = useMemo(() => validateArmy(def, current, ctx), [def, current, ctx]);
  const moveToActive = () =>
    update({
      rules: packRef(active.rules),
      armies: packRef(active.armies),
      armyId: active.armies.armies.some((a) => a.id === current.armyId) ? current.armyId : active.armies.armies[0]!.id,
    });

  return (
    <SafeAreaView style={s.root}>
      <StatusBar style="auto" />
      <ScrollView contentContainerStyle={s.scroll}>
        <Text style={s.h1}>Warmaster Revolution App</Text>
        <Text style={s.muted}>
          Data: {packRef(active.armies)} ({active.armies.channel}) + {packRef(active.rules)} ({active.rules.channel}) · works offline
        </Text>

        <PackNotice
          current={current}
          resolved={resolved}
          active={active}
          available={packs.available}
          onInstall={packs.install}
          onCheckUpdates={packs.checkUpdates}
          onMoveToActive={moveToActive}
        />

        <ArmyEditor current={current} update={update} def={def} armies={resolved.armies} ctx={ctx} points={points} issues={issues} itemsOpen={ui.itemsOpen} setItemsOpen={ui.setItemsOpen} />

        <Chip label="Quick reference for play →" onPress={onPlay} active />

        <RegimentsPicker current={current} update={update} def={def} ctx={ctx} />
        <UnitPicker current={current} update={update} def={def} />

        <SaveShare
          current={current}
          saved={saved}
          persist={persist}
          setStatus={setStatus}
          output={ui.output}
          setOutput={ui.setOutput}
          importText={ui.importText}
          setImportText={ui.setImportText}
        />

        <DataPacksSection packs={packs} onActivate={onActivate} packText={ui.packText} setPackText={ui.setPackText} />

        {status ? <Text style={s.muted}>{status}</Text> : null}

        <SavedArmies saved={saved} onOpen={setCurrent} />
      </ScrollView>
    </SafeAreaView>
  );
}
