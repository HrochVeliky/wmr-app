import { useCallback, useEffect, useMemo, useState } from "react";
import { Pressable, SafeAreaView, ScrollView, Share, StyleSheet, Text, TextInput, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { BUNDLED_PACK } from "@wmr/data";
import type { DataPack, PackIndexEntry, Unit } from "@wmr/data";
import { armyPoints, armyReference, canAttach, eligibleItems, encodeArmy, entryPoints, isGeneralItem, packRef, resolveArmy, validateArmy } from "@wmr/core";
import type { ArmyList, ItemCard, UnitCard } from "@wmr/core";
import { exportBackup, importBackup, loadArmies, saveArmies } from "./storage.ts";
import { packManager } from "./packs.ts";

const SIZES = [1000, 1500, 2000, 3000];

const newList = (pack: DataPack, armyId?: string, size = 1000): ArmyList => ({
  armyId: armyId ?? pack.armies[0]!.id,
  pack: packRef(pack),
  size,
  name: "New army",
  entries: [],
});

const errText = (e: unknown) => (e instanceof Error ? e.message : String(e));

export default function App() {
  const [saved, setSaved] = useState<ArmyList[]>([]);
  const [installed, setInstalled] = useState<DataPack[]>([BUNDLED_PACK]);
  const [active, setActive] = useState<DataPack>(BUNDLED_PACK);
  const [current, setCurrent] = useState<ArmyList>(() => newList(BUNDLED_PACK));
  const [available, setAvailable] = useState<PackIndexEntry[]>([]);
  const [incompatible, setIncompatible] = useState(0);
  const [importText, setImportText] = useState("");
  const [packText, setPackText] = useState("");
  const [status, setStatus] = useState("");
  // Text, který si uživatel může zobrazit, zkopírovat nebo sdílet (kód armády / záloha).
  const [output, setOutput] = useState("");
  // "build" = sestavování armády, "play" = rychlý náhled statistik a pravidel během hry.
  const [view, setView] = useState<"build" | "play">("build");

  const copyOutput = async () => {
    // Bez další závislosti: na webu schránka prohlížeče, v nativní appce se text dá označit dlouhým stiskem.
    const clipboard = (globalThis as { navigator?: { clipboard?: { writeText(t: string): Promise<void> } } }).navigator?.clipboard;
    if (clipboard) {
      await clipboard.writeText(output);
      setStatus("Copied to clipboard.");
    } else {
      setStatus("Long-press the text to select and copy it.");
    }
  };

  const refreshPacks = useCallback(async () => {
    setInstalled(await packManager.installed());
    setActive(await packManager.getActive());
  }, []);

  useEffect(() => {
    loadArmies().then(setSaved);
    refreshPacks();
  }, [refreshPacks]);

  // Armáda se vždy počítá podle balíčku, ke kterému je připnutá (když je nainstalovaný).
  const resolved = useMemo(() => resolveArmy(current, installed, active), [current, installed, active]);
  const def = resolved.def ?? resolved.pack.armies[0]!;
  const pack = resolved.pack;
  const regimentsDef = pack.regiments;
  const points = armyPoints(def, current, pack);
  const issues = useMemo(() => validateArmy(def, current, pack), [def, current, pack]);
  const reference = useMemo(() => armyReference(def, current, pack), [def, current, pack]);
  // Rozbalený výběr předmětů u jednoho záznamu armády.
  const [itemsOpen, setItemsOpen] = useState<number | null>(null);
  const hireable = (regimentsDef?.units ?? []).filter((r) => r.alliedWith.includes(def.id));
  const toggleRegiment = (id: string) => {
    const has = current.regiments?.includes(id);
    update({ regiments: has ? current.regiments!.filter((x) => x !== id) : [...(current.regiments ?? []), id] });
  };

  const update = (patch: Partial<ArmyList>) => setCurrent((c) => ({ ...c, ...patch }));
  const addEntry = (unit: Unit) => update({ entries: [...current.entries, { unit: unit.id }] });
  const removeEntry = (i: number) => update({ entries: current.entries.filter((_, j) => j !== i) });
  const toggleExtra = (i: number, extra: Unit) =>
    update({
      entries: current.entries.map((e, j) => {
        if (j !== i) return e;
        const has = e.extras?.includes(extra.id);
        const extras = has ? e.extras!.filter((x) => x !== extra.id) : [...(e.extras ?? []), extra.id];
        return { ...e, extras };
      }),
    });

  const toggleItem = (i: number, itemId: string) =>
    update({
      entries: current.entries.map((e, j) => {
        if (j !== i) return e;
        const has = e.items?.includes(itemId);
        const items = has ? e.items!.filter((x) => x !== itemId) : [...(e.items ?? []), itemId];
        const { items: _old, ...rest } = e;
        return items.length ? { ...rest, items } : rest;
      }),
    });

  const persist = async (list: ArmyList[]) => {
    setSaved(list);
    await saveArmies(list);
  };
  const saveCurrent = async () => {
    await persist([...saved.filter((s) => s.name !== current.name), current]);
    setStatus(`Saved “${current.name}” (pinned to ${current.pack}).`);
  };
  const doImport = async () => {
    const { armies, errors } = importBackup(importText);
    if (armies.length) await persist([...saved, ...armies]);
    setImportText("");
    setStatus(`Imported ${armies.length}${errors.length ? `, ${errors.length} invalid` : ""}.`);
  };

  // --- správa dat ---
  const run = async (label: string, fn: () => Promise<void>) => {
    setStatus(`${label}…`);
    try {
      await fn();
    } catch (e) {
      setStatus(`${label} failed: ${errText(e)}`);
    }
  };
  const checkUpdates = () =>
    run("Checking for data updates", async () => {
      const r = await packManager.checkForUpdates();
      setAvailable(r.available);
      setIncompatible(r.incompatible.length);
      setStatus(r.available.length ? `${r.available.length} data pack(s) available.` : "You have all available data packs.");
    });
  const install = (e: PackIndexEntry) =>
    run(`Installing ${packRef(e)}`, async () => {
      await packManager.install(e);
      setAvailable((a) => a.filter((x) => packRef(x) !== packRef(e)));
      await refreshPacks();
      setStatus(`Installed ${packRef(e)}.`);
    });
  const activate = (p: DataPack) =>
    run(`Switching to ${packRef(p)}`, async () => {
      await packManager.activate(packRef(p));
      await refreshPacks();
      // Prázdná rozpracovaná armáda přejde na nový balíček; neprázdná zůstane připnutá k původnímu.
      if (current.entries.length === 0) setCurrent(newList(p, undefined, current.size));
      setStatus(`Active data: ${packRef(p)}.`);
    });
  const removePack = (p: DataPack) =>
    run(`Removing ${packRef(p)}`, async () => {
      await packManager.remove(packRef(p));
      await refreshPacks();
      setStatus(`Removed ${packRef(p)}.`);
    });
  const importPack = () =>
    run("Importing data pack", async () => {
      const p = await packManager.importPack(packText);
      setPackText("");
      await refreshPacks();
      setStatus(`Imported custom pack ${packRef(p)}.`);
    });
  const moveToActive = () => update({ pack: packRef(active), armyId: active.armies.some((a) => a.id === current.armyId) ? current.armyId : active.armies[0]!.id });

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

  const hosts = def.units.filter((u) => u.kind === "troop" || u.kind === "character");
  const extrasFor = (host: Unit) => def.units.filter((u) => (u.kind === "mount" || u.kind === "addon") && canAttach(u, host));
  const wantedAvailable = available.find((e) => packRef(e) === resolved.wanted);

  if (view === "play") {
    return (
      <SafeAreaView style={s.root}>
        <StatusBar style="auto" />
        <ScrollView contentContainerStyle={s.scroll}>
          <View style={s.row}>
            <Text style={[s.h1, { flexGrow: 1 }]}>{current.name}</Text>
            <Chip label="← Back to builder" onPress={() => setView("build")} />
          </View>
          <Text style={s.muted}>
            {def.name} · {points}/{current.size} pts · {packRef(resolved.pack)} · works offline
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

  return (
    <SafeAreaView style={s.root}>
      <StatusBar style="auto" />
      <ScrollView contentContainerStyle={s.scroll}>
        <Text style={s.h1}>Warmaster Revolution App</Text>
        <Text style={s.muted}>Data: {packRef(active)} ({active.channel}) · works offline</Text>

        {!resolved.exact && (
          <View style={s.warn}>
            <Text>
              This army was built with {resolved.wanted}, which is not installed. It is shown with {packRef(resolved.pack)}, so the numbers may differ.
            </Text>
            {wantedAvailable ? <Chip label={`Download ${resolved.wanted}`} onPress={() => install(wantedAvailable)} /> : <Chip label="Check for data updates" onPress={checkUpdates} />}
          </View>
        )}
        {resolved.exact && current.pack !== packRef(active) && (
          <View style={s.row}>
            <Text style={s.muted}>Pinned to {current.pack}.</Text>
            <Chip label={`Move to ${packRef(active)}`} onPress={moveToActive} />
          </View>
        )}

        <TextInput style={s.input} value={current.name} onChangeText={(name) => update({ name })} />
        <View style={s.row}>
          {resolved.pack.armies.map((a) => (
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
                <Chip label="✕" onPress={() => removeEntry(i)} />
              </View>
              <View style={s.row}>
                {host &&
                  extrasFor(host).map((x) => (
                    <Chip key={x.id} label={`${x.name} +${x.points}`} active={e.extras?.includes(x.id)} onPress={() => toggleExtra(i, x)} />
                  ))}
              </View>
              <EntryItems
                entry={e}
                options={eligibleItems(def, pack, e).filter(({ item }) => offerItem(i, item.id))}
                names={itemNames}
                open={itemsOpen === i}
                onToggleOpen={() => setItemsOpen(itemsOpen === i ? null : i)}
                onToggleItem={(id) => toggleItem(i, id)}
              />
            </View>
          );
        })}

        <Chip label="Quick reference for play →" onPress={() => setView("play")} active />

        {hireable.length > 0 && (
          <>
            <Text style={s.h2}>Regiments of Renown ({current.regiments?.length ?? 0})</Text>
            <Text style={s.muted}>
              Hire up to {regimentsDef!.maxPerThousand} per full 1000 points. Only regiments your army may hire are listed (Allies Table).
            </Text>
            <View style={s.row}>
              {hireable.map((r) => (
                <Chip key={r.id} label={`${r.name} ${r.points}`} active={current.regiments?.includes(r.id)} onPress={() => toggleRegiment(r.id)} />
              ))}
            </View>
          </>
        )}

        <Text style={s.h2}>Add unit</Text>
        <View style={s.row}>
          {hosts.map((u) => (
            <Chip key={u.id} label={`${u.name} ${u.points}`} onPress={() => addEntry(u)} />
          ))}
        </View>

        <Text style={s.h2}>Save & share</Text>
        <View style={s.row}>
          <Chip label="Save" onPress={saveCurrent} />
          <Chip label="Show code" onPress={() => setOutput(encodeArmy(current))} />
          <Chip label="Backup all" onPress={() => setOutput(exportBackup(saved))} />
        </View>
        {output ? (
          <View style={s.card}>
            <TextInput style={s.input} multiline editable={false} selectTextOnFocus value={output} />
            <View style={s.row}>
              <Chip label="Copy" onPress={copyOutput} />
              <Chip label="Share…" onPress={() => Share.share({ message: output })} />
              <Chip label="Close" onPress={() => setOutput("")} />
            </View>
          </View>
        ) : null}
        <TextInput style={[s.input, { minHeight: 60 }]} multiline placeholder="Paste a share code or backup here" value={importText} onChangeText={setImportText} />
        <Chip label="Import" onPress={doImport} />

        <Text style={s.h2}>Data packs</Text>
        <Text style={s.muted}>Armies are pinned to the data version they were built with. Switching data never changes saved armies.</Text>
        {installed.map((p) => {
          const ref = packRef(p);
          const isActive = ref === packRef(active);
          return (
            <View key={ref} style={s.card}>
              <Text style={s.cardTitle}>
                {p.name} {isActive ? "· active" : ""}
              </Text>
              <Text style={s.muted}>
                {ref} · {p.channel}
                {p === BUNDLED_PACK ? " · bundled" : ""} · {p.armies.length} armies
              </Text>
              <View style={s.row}>
                {!isActive && <Chip label="Use" onPress={() => activate(p)} />}
                {p !== BUNDLED_PACK && <Chip label="Remove" onPress={() => removePack(p)} />}
              </View>
            </View>
          );
        })}
        <Chip label="Check for data updates" onPress={checkUpdates} />
        {available.map((e) => (
          <View key={packRef(e)} style={s.card}>
            <Text style={s.cardTitle}>{e.name}</Text>
            <Text style={s.muted}>
              {packRef(e)} · {e.channel} · {Math.round(e.bytes / 1024)} kB
            </Text>
            <Chip label="Download" onPress={() => install(e)} />
          </View>
        ))}
        {incompatible > 0 && <Text style={s.muted}>{incompatible} data pack(s) need a newer version of the app.</Text>}
        <TextInput style={[s.input, { minHeight: 60 }]} multiline placeholder="Advanced: paste a custom data pack (JSON) from the community" value={packText} onChangeText={setPackText} />
        <Chip label="Import custom pack" onPress={importPack} />

        {status ? <Text style={s.muted}>{status}</Text> : null}

        <Text style={s.h2}>Saved armies ({saved.length})</Text>
        {saved.map((a, i) => (
          <Pressable key={i} onPress={() => setCurrent(a)} style={s.card}>
            <Text style={s.cardTitle}>{a.name}</Text>
            <Text style={s.muted}>
              {a.armyId} · {a.size} pts · {a.entries.length} units · {a.pack}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function StatCard({ card }: { card: UnitCard }) {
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

function EntryItems({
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

function ItemBlock({ item }: { item: ItemCard }) {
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

function RuleBlock({ label, summary, pageLabel }: { label: string; summary: string; pageLabel?: string }) {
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

function Chip({ label, onPress, active }: { label: string; onPress?: () => void; active?: boolean }) {
  return (
    <Pressable onPress={onPress} style={[s.chip, active && s.chipActive]}>
      <Text style={active ? s.chipTextActive : s.chipText}>{label}</Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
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
