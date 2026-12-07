import type { ArmyDefinition } from "@wmr/data";
import { findItem } from "./items.ts";
import type { PackExtras } from "./items.ts";
import type { ArmyList } from "./types.ts";
import { armyPoints, entryPoints } from "./validate.ts";

/**
 * Soupiska jako prostý text (pro soupeře nebo pořadatele). Herní názvy zůstávají anglicky jako v knihách.
 * Stejné záznamy (jednotka + nosič/přídavky + předměty) se sloučí do "4× Halberdiers".
 */
export function armyListText(def: ArmyDefinition, list: ArmyList, ctx?: PackExtras): string {
  const names = new Map(def.units.map((u) => [u.id, u.name]));
  const itemName = (id: string) => findItem(def, ctx, id)?.name ?? id;
  const groups = new Map<string, { label: string; count: number; points: number }>();
  for (const e of list.entries) {
    const parts = [names.get(e.unit) ?? e.unit, ...(e.extras ?? []).map((x) => names.get(x) ?? x), ...(e.items ?? []).map(itemName)];
    const key = JSON.stringify([e.unit, [...(e.extras ?? [])].sort(), [...(e.items ?? [])].sort()]);
    const g = groups.get(key);
    if (g) g.count++;
    else groups.set(key, { label: parts.join(" + "), count: 1, points: entryPoints(def, e, ctx) });
  }
  const lines = [list.name, `${def.name} · ${armyPoints(def, list, ctx)}/${list.size} pts · ${list.armies} + ${list.rules}`, ""];
  for (const g of groups.values()) lines.push(`${g.count > 1 ? `${g.count}× ` : ""}${g.label} — ${g.points * g.count} pts`);
  const hired = (list.regiments ?? []).map((id) => ctx?.regiments?.units.find((r) => r.id === id)).filter((r) => r !== undefined);
  if (hired.length) {
    lines.push("", "Regiments of Renown:");
    for (const r of hired) lines.push(`${r.name} — ${r.points} pts`);
  }
  return lines.join("\n");
}
