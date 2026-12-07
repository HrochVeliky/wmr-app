import { useCallback, useEffect, useState } from "react";
import { BUNDLED_ARMIES, BUNDLED_RULES } from "@wmr/data";
import type { DataPack, PackIndexEntry } from "@wmr/data";
import { packRef } from "@wmr/core";
import type { ActivePacks } from "@wmr/core";
import { packManager } from "../packs.ts";
import { errText } from "../util.ts";

// Stav nainstalovaných a dostupných datových balíčků (pravidla i armády) a akce nad nimi.
// Každá akce hlásí průběh a výsledek přes setStatus.
export function useDataPacks(setStatus: (status: string) => void) {
  const [installed, setInstalled] = useState<DataPack[]>([BUNDLED_RULES, BUNDLED_ARMIES]);
  const [active, setActive] = useState<ActivePacks>({ rules: BUNDLED_RULES, armies: BUNDLED_ARMIES });
  const [available, setAvailable] = useState<PackIndexEntry[]>([]);
  const [incompatible, setIncompatible] = useState(0);

  const refresh = useCallback(async () => {
    setInstalled(await packManager.installed());
    setActive(await packManager.getActive());
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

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
      await refresh();
      setStatus(`Installed ${packRef(e)}.`);
    });

  // onActivated se zavolá po přepnutí, ještě před hlášením stavu.
  const activate = (p: DataPack, onActivated?: () => void) =>
    run(`Switching to ${packRef(p)}`, async () => {
      await packManager.activate(packRef(p));
      await refresh();
      onActivated?.();
      setStatus(`Active data: ${packRef(p)}.`);
    });

  const remove = (p: DataPack) =>
    run(`Removing ${packRef(p)}`, async () => {
      await packManager.remove(packRef(p));
      await refresh();
      setStatus(`Removed ${packRef(p)}.`);
    });

  // onImported se zavolá jen po úspěšném importu.
  const importPack = (json: string, onImported?: () => void) =>
    run("Importing data pack", async () => {
      const p = await packManager.importPack(json);
      onImported?.();
      await refresh();
      setStatus(`Imported custom pack ${packRef(p)}.`);
    });

  return { installed, active, available, incompatible, checkUpdates, install, activate, remove, importPack };
}

export type DataPacks = ReturnType<typeof useDataPacks>;
