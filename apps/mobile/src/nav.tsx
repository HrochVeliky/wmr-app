import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { BackHandler, Platform } from "react-native";

/**
 * Jednoduchá navigace bez další knihovny: zásobník obrazovek nad jednou ze tří hlavních záložek.
 * Systémové tlačítko Zpět (Android) i tlačítko Zpět v prohlížeči vrací o obrazovku zpět.
 */
export type ArmyTab = "roster" | "play" | "share";
export type RootTab = "armies" | "library" | "game" | "settings";
export type Route =
  | { name: RootTab }
  | { name: "newArmy" }
  | { name: "army"; id: string; tab: ArmyTab }
  | { name: "addUnit"; id: string }
  | { name: "libraryArmy"; armyId: string }
  | { name: "gameOverview" }
  | { name: "gameTable"; id: string };

export interface Nav {
  route: Route;
  /** Hlavní záložka, pod kterou je aktuální obrazovka. */
  root: RootTab;
  canGoBack: boolean;
  push: (r: Route) => void;
  /** Nahradí aktuální obrazovku (např. "Nová armáda" → detail vytvořené armády). */
  replace: (r: Route) => void;
  back: () => void;
  /** Přepne hlavní záložku a zahodí otevřené obrazovky. */
  switchTab: (tab: RootTab) => void;
}

const Ctx = createContext<Nav | null>(null);
const web = Platform.OS === "web" && typeof window !== "undefined";

export function NavProvider({ children }: { children: ReactNode }) {
  const [stack, setStack] = useState<Route[]>([{ name: "armies" }]);
  const depth = useRef(1);
  depth.current = stack.length;

  // Prohlížeč: každá otevřená obrazovka = záznam v historii, aby fungovalo tlačítko Zpět.
  useEffect(() => {
    if (!web) return;
    const onPop = () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (Platform.OS === "web") return;
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (depth.current <= 1) return false;
      setStack((s) => s.slice(0, -1));
      return true;
    });
    return () => sub.remove();
  }, []);

  const push = useCallback((r: Route) => {
    if (web) window.history.pushState(null, "");
    setStack((s) => [...s, r]);
  }, []);
  const replace = useCallback((r: Route) => setStack((s) => [...s.slice(0, -1), r]), []);
  const back = useCallback(() => {
    if (web && depth.current > 1) window.history.back();
    else setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));
  }, []);
  const switchTab = useCallback((tab: RootTab) => {
    if (web && depth.current > 1) window.history.go(-(depth.current - 1));
    setStack([{ name: tab }]);
  }, []);

  const value = useMemo<Nav>(() => {
    const route = stack[stack.length - 1]!;
    return { route, root: stack[0]!.name as RootTab, canGoBack: stack.length > 1, push, replace, back, switchTab };
  }, [stack, push, replace, back, switchTab]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useNav(): Nav {
  const v = useContext(Ctx);
  if (!v) throw new Error("useNav outside NavProvider");
  return v;
}
