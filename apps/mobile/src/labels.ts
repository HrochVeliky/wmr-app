import type { ArmyList, Issue } from "@wmr/core";
import type { ArmyDefinition, Unit } from "@wmr/data";
import { en } from "./i18n/en.ts";
import type { MessageKey } from "./i18n/en.ts";
import type { Params } from "./i18n/translate.ts";

type T = (key: MessageKey, params?: Params) => string;
const has = (k: string): k is MessageKey => k in en;

/** Typ jednotky z dat ("infantry") → text v jazyce appky; neznámý typ zůstane, jak je. */
export function typeLabel(t: T, type: string): string {
  const k = `type.${type}`;
  return has(k) ? t(k) : type;
}

/** Zpráva o chybě armády v jazyce appky; kódy bez překladu použijí anglickou zprávu z core. */
export function issueText(t: T, issue: Issue, def: ArmyDefinition, list: ArmyList): string {
  const k = `issue.${issue.code}`;
  if (!has(k)) return issue.message;
  const id = issue.unitId ?? (issue.entry !== undefined ? list.entries[issue.entry]?.unit : undefined);
  const unit = def.units.find((u) => u.id === id)?.name ?? def.items?.find((i) => i.id === id)?.name ?? id ?? "";
  return t(k, { unit, required: issue.required ?? "", actual: issue.actual ?? "" });
}

/** Sekce sestavy, do které jednotka patří. */
export type SectionKey = "characters" | "infantry" | "cavalry" | "chariot" | "monster" | "artillery" | "machine" | "mounts";
export function sectionOf(u: Pick<Unit, "kind" | "type">): SectionKey {
  if (u.kind === "character") return "characters";
  if (u.kind === "mount" || u.kind === "addon") return "mounts";
  return (["infantry", "cavalry", "chariot", "monster", "artillery", "machine"] as const).find((s) => s === u.type) ?? "infantry";
}
export const SECTION_ORDER: SectionKey[] = ["characters", "infantry", "cavalry", "chariot", "monster", "artillery", "machine", "mounts"];

/** Stupeň předmětu (superior / major / minor) v jazyce appky. */
export function gradeLabel(t: T, grade: string): string {
  const k = `grade.${grade}`;
  return has(k) ? t(k) : grade;
}
