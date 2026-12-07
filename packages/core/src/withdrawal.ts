import type { ArmyDefinition } from "@wmr/data";
import { ruleView } from "./cards.ts";
import type { RuleView } from "./cards.ts";
import type { PackExtras } from "./items.ts";
import type { ArmyList } from "./types.ts";

/** Počet jednotek armády pro ústup a kolik jich musí padnout, než armáda ustoupí (break point). */
export interface BreakPoint {
  /** Jednotky, které se počítají (bez postav; u některých armád jen vybrané jednotky). */
  units: number;
  /** Kolik ztracených jednotek znamená ústup. */
  breakPoint: number;
  /** Obecné pravidlo z balíčku pravidel (název, shrnutí, strana). */
  rule: { title: string; summary: string; page: number };
  /** Pravidlo armády, které výpočet mění (Bretonnia, Nippon, Goblins …). */
  armyRule?: RuleView;
}

/**
 * Break point podle pravidla z balíčku pravidel (ctx.withdrawal) a výjimek armády (def.withdrawal).
 * Počítají se kusy v soupisce a najaté Regiments of Renown; druhy z excludeKinds (postavy) ne.
 * Bez pravidla v balíčku (starší balíček) vrací undefined.
 */
export function breakPoint(def: ArmyDefinition, list: ArmyList, ctx?: PackExtras): BreakPoint | undefined {
  const w = ctx?.withdrawal;
  if (!w) return undefined;
  const ex = def.withdrawal;
  const kinds = new Map(def.units.map((u) => [u.id, u.kind]));
  for (const r of ctx?.regiments?.units ?? []) kinds.set(r.id, r.kind);
  const counts = (id: string) => {
    const kind = kinds.get(id);
    if (!kind || w.excludeKinds.includes(kind)) return false;
    if (ex?.countOnly && !ex.countOnly.includes(id)) return false;
    return !ex?.exclude?.includes(id);
  };
  const units = list.entries.filter((e) => counts(e.unit)).length + (list.regiments ?? []).filter(counts).length;
  const extra = ex?.extraLosses ?? 0;
  const rule = ex ? def.rules.find((r) => r.id === ex.rule) : undefined;
  return {
    units,
    breakPoint: units === 0 ? 0 : Math.ceil(units * w.lossShare) + extra,
    rule: { title: w.title, summary: w.summary, page: w.page },
    ...(rule ? { armyRule: ruleView(rule) } : {}),
  };
}
