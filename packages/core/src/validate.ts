import type { ArmyDefinition, Unit } from "@wmr/data";
import type { ArmyEntry, ArmyList, Issue } from "./types.ts";

/**
 * Kolik "tisícovek" se používá pro min/max.
 * Pravidla: velikost se zaokrouhlí dolů na celé tisíce; pod 1000 se použijí
 * maxima pro 1000 a minima se ignorují (viz Selecting the Army).
 */
export function armyTiers(size: number): { tiers: number; ignoreMinimums: boolean } {
  if (size < 1000) return { tiers: 1, ignoreMinimums: true };
  return { tiers: Math.floor(size / 1000), ignoreMinimums: false };
}

function unitMap(def: ArmyDefinition): Map<string, Unit> {
  return new Map(def.units.map((u) => [u.id, u]));
}

export function entryPoints(def: ArmyDefinition, entry: ArmyEntry): number {
  const units = unitMap(def);
  let sum = units.get(entry.unit)?.points ?? 0;
  for (const x of entry.extras ?? []) sum += units.get(x)?.points ?? 0;
  return sum;
}

export function armyPoints(def: ArmyDefinition, list: ArmyList): number {
  return list.entries.reduce((s, e) => s + entryPoints(def, e), 0);
}

/** Smí být přívěsek `extra` přidán k jednotce `host`? */
export function canAttach(extra: Unit, host: Unit): boolean {
  const a = extra.attach;
  if (!a) return false;
  if (a.excludeUnits?.includes(host.id)) return false;
  if (a.units?.includes(host.id)) return true;
  if (a.types?.includes(host.type)) return true;
  return false;
}

/** Spočítá výskyty jednotek včetně přívěsků. */
export function countUnits(def: ArmyDefinition, list: ArmyList): Map<string, number> {
  const counts = new Map<string, number>();
  const bump = (id: string) => counts.set(id, (counts.get(id) ?? 0) + 1);
  for (const e of list.entries) {
    bump(e.unit);
    for (const x of e.extras ?? []) bump(x);
  }
  return counts;
}

export function validateArmy(def: ArmyDefinition, list: ArmyList): Issue[] {
  const issues: Issue[] = [];
  const units = unitMap(def);

  list.entries.forEach((e, i) => {
    const host = units.get(e.unit);
    if (!host) {
      issues.push({ code: "UNKNOWN_UNIT", unitId: e.unit, entry: i, message: `Unknown unit "${e.unit}"` });
      return;
    }
    const kindsSeen = new Set<string>();
    for (const x of e.extras ?? []) {
      const extra = units.get(x);
      if (!extra) {
        issues.push({ code: "UNKNOWN_UNIT", unitId: x, entry: i, message: `Unknown unit "${x}"` });
        continue;
      }
      if ((extra.kind !== "mount" && extra.kind !== "addon") || !canAttach(extra, host)) {
        issues.push({ code: "EXTRA_NOT_ALLOWED", unitId: x, entry: i, message: `${extra.name} cannot be attached to ${host.name}` });
      }
      if (kindsSeen.has(extra.kind)) {
        issues.push({ code: "EXTRA_DUPLICATE_KIND", unitId: x, entry: i, message: `${host.name} already has a ${extra.kind}` });
      }
      kindsSeen.add(extra.kind);
    }
  });

  const points = armyPoints(def, list);
  if (points > list.size) {
    issues.push({ code: "OVER_POINTS", required: list.size, actual: points, message: `Army costs ${points} points, limit is ${list.size}` });
  }

  const counts = countUnits(def, list);
  const { tiers, ignoreMinimums } = armyTiers(list.size);

  for (const u of def.units) {
    const n = counts.get(u.id) ?? 0;

    if (u.type === "general") {
      if (n !== 1) issues.push({ code: "GENERAL_COUNT", unitId: u.id, required: 1, actual: n, message: `Army needs exactly one General (has ${n})` });
      continue;
    }

    if (u.max !== null && n > u.max * tiers) {
      issues.push({ code: "ABOVE_MAX", unitId: u.id, required: u.max * tiers, actual: n, message: `${u.name}: at most ${u.max * tiers} allowed (has ${n})` });
    }

    if (u.min !== null && !ignoreMinimums) {
      let credit = 0;
      for (const c of def.minCredits ?? []) {
        if (c.countsTowardMinOf === u.id) credit += Math.min(counts.get(c.unit) ?? 0, c.perThousand * tiers);
      }
      if (n + credit < u.min * tiers) {
        issues.push({ code: "BELOW_MIN", unitId: u.id, required: u.min * tiers, actual: n + credit, message: `${u.name}: at least ${u.min * tiers} required (has ${n + credit})` });
      }
    }
  }

  for (const c of def.constraints ?? []) {
    const n = counts.get(c.unit) ?? 0;
    if (c.kind === "absoluteMax" && n > c.max) {
      issues.push({ code: "ABSOLUTE_MAX", unitId: c.unit, required: c.max, actual: n, message: `${units.get(c.unit)?.name}: at most ${c.max} per army` });
    }
    if (c.kind === "requires" && n > 0 && !c.anyOf.some((id) => (counts.get(id) ?? 0) > 0)) {
      const names = c.anyOf.map((id) => units.get(id)?.name ?? id).join(" / ");
      issues.push({ code: "REQUIRES", unitId: c.unit, message: `${units.get(c.unit)?.name} requires at least one of: ${names}` });
    }
  }

  return issues;
}
