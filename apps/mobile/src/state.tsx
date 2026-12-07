import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { armyPoints, localizePack, nowTimestamp, packContext, resolveArmy, validateArmy } from "@wmr/core";
import type { ArmyList, Issue, PackExtras, ResolvedArmy } from "@wmr/core";
import type { ArmyDefinition, DataPack } from "@wmr/data";
import { useDataPacks } from "./hooks/useDataPacks.ts";
import type { DataPacks } from "./hooks/useDataPacks.ts";
import { useSettings } from "./settings.tsx";
import { importBackup, loadArmies, newId, saveArmies } from "./storage.ts";
import type { SavedArmy } from "./storage.ts";

/**
 * Sdílený stav appky: uložené armády (ukládají se automaticky při každé změně), datové balíčky
 * a krátká hlášení (toast). Herní logika zůstává v @wmr/core.
 */
export interface AppData {
  armies: SavedArmy[];
  loaded: boolean;
  packs: DataPacks;
  /** Přidá armádu a vrátí její id. */
  create: (list: ArmyList) => string;
  /** Změní armádu a nastaví datum úpravy. */
  update: (id: string, patch: Partial<ArmyList> | ((l: ArmyList) => Partial<ArmyList>)) => void;
  remove: (id: string) => void;
  duplicate: (id: string, name: string) => string | undefined;
  /** Import kódů / zálohy: vrátí počet naimportovaných a chybných řádků. */
  importText: (text: string) => { imported: number; invalid: number };
  toast: string;
  notify: (msg: string) => void;
}

const Ctx = createContext<AppData | null>(null);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const { t, settings } = useSettings();
  const [armies, setArmies] = useState<SavedArmy[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [toast, setToast] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(""), 3500);
  }, []);
  const rawPacks = useDataPacks(notify, t);
  // Herní data v jazyce zvoleném v Nastavení (zvlášť pravidla a armády); id se nemění, takže uložené armády platí dál.
  const { rulesLanguage, armiesLanguage } = settings;
  const localized = useMemo(() => {
    const loc = (p: DataPack) => localizePack(p, p.type === "rules" ? rulesLanguage : armiesLanguage);
    return {
      installed: rawPacks.installed.map(loc),
      active: { rules: localizePack(rawPacks.active.rules, rulesLanguage), armies: localizePack(rawPacks.active.armies, armiesLanguage) },
    };
  }, [rawPacks.installed, rawPacks.active, rulesLanguage, armiesLanguage]);
  const packs: DataPacks = { ...rawPacks, ...localized };

  useEffect(() => {
    loadArmies().then((a) => {
      setArmies(a);
      setLoaded(true);
    });
  }, []);

  // Každá změna se hned uloží (bez tlačítka Uložit).
  const commit = useCallback((fn: (a: SavedArmy[]) => SavedArmy[]) => {
    setArmies((prev) => {
      const next = fn(prev);
      saveArmies(next).catch(() => {});
      return next;
    });
  }, []);

  const create = useCallback(
    (list: ArmyList) => {
      const id = newId();
      commit((a) => [{ id, list }, ...a]);
      return id;
    },
    [commit],
  );
  const update = useCallback(
    (id: string, patch: Partial<ArmyList> | ((l: ArmyList) => Partial<ArmyList>)) =>
      commit((a) => a.map((x) => (x.id === id ? { id, list: { ...x.list, ...(typeof patch === "function" ? patch(x.list) : patch), updatedAt: nowTimestamp() } } : x))),
    [commit],
  );
  const remove = useCallback((id: string) => commit((a) => a.filter((x) => x.id !== id)), [commit]);
  const armiesRef = useRef(armies);
  armiesRef.current = armies;
  const duplicate = useCallback(
    (id: string, name: string) => {
      const src = armiesRef.current.find((x) => x.id === id);
      if (!src) return undefined;
      const { importedAt: _i, updatedAt: _u, ...rest } = src.list;
      return create({ ...rest, name, createdAt: nowTimestamp() });
    },
    [create],
  );
  const importText = useCallback(
    (text: string) => {
      const { armies: imported, errors } = importBackup(text);
      if (imported.length) commit((a) => [...imported.map((list) => ({ id: newId(), list })), ...a]);
      return { imported: imported.length, invalid: errors.length };
    },
    [commit],
  );

  const value = useMemo<AppData>(
    () => ({ armies, loaded, packs, create, update, remove, duplicate, importText, toast, notify }),
    [armies, loaded, packs, create, update, remove, duplicate, importText, toast, notify],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAppData(): AppData {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAppData outside AppDataProvider");
  return v;
}

/** Vše, co obrazovky potřebují k jedné armádě: balíčky, definice armády, body a chyby. */
export interface ArmyView {
  list: ArmyList;
  resolved: ResolvedArmy;
  def: ArmyDefinition;
  ctx: PackExtras;
  points: number;
  issues: Issue[];
}

export function armyView(list: ArmyList, packs: Pick<DataPacks, "installed" | "active">): ArmyView {
  const resolved = resolveArmy(list, packs.installed, packs.active);
  const def = resolved.def ?? resolved.armies.armies[0]!;
  const ctx = packContext(resolved.rules, resolved.armies);
  return { list, resolved, def, ctx, points: armyPoints(def, list, ctx), issues: validateArmy(def, list, ctx) };
}

export function useArmyView(list: ArmyList | undefined): ArmyView | undefined {
  const { packs } = useAppData();
  return useMemo(() => (list ? armyView(list, packs) : undefined), [list, packs.installed, packs.active]);
}
