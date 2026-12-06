import type { ArmyDefinition } from "./types.ts";

/** Nejvyšší verze formátu balíčků, kterou tahle verze kódu umí číst. */
export const PACK_SCHEMA = 1;

const KINDS = ["troop", "character", "mount", "addon"];
const CHANNELS = ["stable", "experimental", "custom"];
export const ID_RE = /^[a-z0-9-]+$/;
export const VERSION_RE = /^[A-Za-z0-9][A-Za-z0-9.+-]*$/;

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const isStr = (v: unknown): v is string => typeof v === "string";
const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const isNumOrNull = (v: unknown): boolean => v === null || isNum(v);
const isStrArr = (v: unknown): v is string[] => Array.isArray(v) && v.every(isStr);

/** Tvar dat (typy polí). Data z internetu jsou nedůvěryhodná, proto nic nepředpokládáme. */
function armyShapeErrors(a: unknown): string[] {
  if (!isObj(a)) return ["army is not an object"];
  const e: string[] = [];
  if (!isStr(a.id)) e.push("army.id must be a string");
  if (!isStr(a.name)) e.push("army.name must be a string");
  const src = a.source;
  if (!isObj(src) || !isStr(src.book) || !isStr(src.version) || !isNum(src.page)) e.push("army.source needs book, version, page");
  if (!Array.isArray(a.units) || a.units.length === 0 || a.units.length > 200) e.push("army.units must be a non-empty array (max 200)");
  else {
    a.units.forEach((u: unknown, i: number) => {
      const p = `units[${i}]`;
      if (!isObj(u)) return void e.push(`${p} is not an object`);
      for (const k of ["id", "name", "type", "attacks", "unitSize"]) if (!isStr(u[k])) e.push(`${p}.${k} must be a string`);
      if (!isStr(u.kind) || !KINDS.includes(u.kind)) e.push(`${p}.kind invalid`);
      for (const k of ["hits", "armour", "command", "min", "max"]) if (!isNumOrNull(u[k])) e.push(`${p}.${k} must be a number or null`);
      if (!isNum(u.points)) e.push(`${p}.points must be a number`);
      if (u.rules !== undefined && !isStrArr(u.rules)) e.push(`${p}.rules must be string[]`);
      if (u.notes !== undefined && !isStr(u.notes)) e.push(`${p}.notes must be a string`);
      if (u.attach !== undefined) {
        const at = u.attach;
        if (!isObj(at) || (["units", "types", "excludeUnits"] as const).some((k) => at[k] !== undefined && !isStrArr(at[k]))) e.push(`${p}.attach invalid`);
      }
    });
  }
  if (!Array.isArray(a.rules) || !a.rules.every((r: unknown) => isObj(r) && isStr(r.id) && isStr(r.title) && isStr(r.summary))) e.push("army.rules must be [{id,title,summary}]");
  if (a.constraints !== undefined) {
    if (!Array.isArray(a.constraints)) e.push("army.constraints must be an array");
    else
      for (const c of a.constraints as unknown[]) {
        const ok =
          isObj(c) &&
          ((c.kind === "requires" && isStr(c.unit) && isStrArr(c.anyOf)) || (c.kind === "absoluteMax" && isStr(c.unit) && isNum(c.max)));
        if (!ok) e.push("army.constraints entry invalid");
      }
  }
  if (a.minCredits !== undefined) {
    if (!Array.isArray(a.minCredits) || !a.minCredits.every((m: unknown) => isObj(m) && isStr(m.unit) && isStr(m.countsTowardMinOf) && isNum(m.perThousand)))
      e.push("army.minCredits invalid");
  }
  return e;
}

/** Úplná kontrola jedné armády (tvar + odkazy + pravidla knihy). Vrací seznam chyb; prázdný = OK. */
export function validateArmyDefinition(input: unknown): string[] {
  const shape = armyShapeErrors(input);
  if (shape.length) return shape.map((m) => `${isObj(input) && isStr(input.id) ? input.id : "?"}: ${m}`);

  const a = input as ArmyDefinition;
  const errors: string[] = [];
  const fail = (msg: string) => errors.push(`${a.id}: ${msg}`);

  if (!ID_RE.test(a.id)) fail("army id must match [a-z0-9-]+");

  const ids = new Set<string>();
  for (const u of a.units) {
    if (ids.has(u.id)) fail(`duplicate unit id ${u.id}`);
    ids.add(u.id);
    if (!ID_RE.test(u.id)) fail(`unit id ${u.id} must match [a-z0-9-]+ (used in share codes)`);
    if (!(u.points > 0)) fail(`${u.id}: points must be > 0`);
    if (u.min !== null && u.max !== null && u.min > u.max) fail(`${u.id}: min > max`);
    if ((u.kind === "mount" || u.kind === "addon") && !u.attach) fail(`${u.id}: mount/addon needs attach`);
  }
  const ruleIds = new Set(a.rules.map((r) => r.id));
  for (const u of a.units) {
    for (const r of u.rules ?? []) if (!ruleIds.has(r)) fail(`${u.id}: unknown rule ${r}`);
    for (const t of [...(u.attach?.units ?? []), ...(u.attach?.excludeUnits ?? [])])
      if (!ids.has(t)) fail(`${u.id}: attach references unknown unit ${t}`);
  }
  for (const c of a.constraints ?? []) {
    const refs = c.kind === "requires" ? [c.unit, ...c.anyOf] : [c.unit];
    for (const r of refs) if (!ids.has(r)) fail(`constraint references unknown unit ${r}`);
  }
  for (const m of a.minCredits ?? [])
    for (const r of [m.unit, m.countsTowardMinOf]) if (!ids.has(r)) fail(`minCredit references unknown unit ${r}`);
  const generals = a.units.filter((u) => u.type === "general");
  if (generals.length !== 1) fail(`expected exactly one General entry, found ${generals.length}`);
  return errors;
}

/** Úplná kontrola hotového balíčku (i staženého z internetu). Prázdný seznam = OK. */
export function validatePack(input: unknown): string[] {
  if (!isObj(input)) return ["pack is not an object"];
  const e: string[] = [];
  if (!isNum(input.schema)) e.push("pack.schema must be a number");
  if (!isStr(input.id) || !ID_RE.test(input.id) || input.id.length > 40) e.push("pack.id must match [a-z0-9-]+ (max 40)");
  if (!isStr(input.name) || input.name.length === 0 || input.name.length > 120) e.push("pack.name must be 1-120 characters");
  if (!isStr(input.channel) || !CHANNELS.includes(input.channel)) e.push("pack.channel invalid");
  if (!isStr(input.version) || !VERSION_RE.test(input.version) || input.version.length > 40) e.push("pack.version invalid");
  if ("extends" in input) e.push("built packs must not contain 'extends'");
  if (!Array.isArray(input.armies) || input.armies.length === 0 || input.armies.length > 100) {
    e.push("pack.armies must be a non-empty array (max 100)");
    return e;
  }
  const seen = new Set<string>();
  for (const a of input.armies as unknown[]) {
    e.push(...validateArmyDefinition(a));
    if (isObj(a) && isStr(a.id)) {
      if (seen.has(a.id)) e.push(`duplicate army id ${a.id}`);
      seen.add(a.id);
    }
  }
  return e;
}
