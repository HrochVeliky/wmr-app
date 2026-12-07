import type { Unit } from "@wmr/data";

/**
 * Ikona typu jednotky. Určuje se z dat (Unit.type a útok), ne ručním seznamem:
 * - pěchota a jízda se střelbou = útok ve tvaru "X/Y" (boj/střelba),
 * - vozy postav (chariot-mount) = vůz, monstrózní nosiče = monstrum, ostatní nosiče = nosič,
 * - neznámý typ (např. special-bonus nebo typ z komunitního balíčku) = vylepšení.
 * Létání není typ, ale vlastnost (Unit.flying); appka ho kreslí jako doplňkovou ikonu.
 */
export type UnitIcon =
  | "infantry"
  | "shootingInfantry"
  | "cavalry"
  | "shootingCavalry"
  | "chariot"
  | "monster"
  | "machine"
  | "artillery"
  | "general"
  | "hero"
  | "wizard"
  | "mount"
  | "upgrade";

export const UNIT_ICONS: readonly UnitIcon[] = ["infantry", "shootingInfantry", "cavalry", "shootingCavalry", "chariot", "monster", "machine", "artillery", "general", "hero", "wizard", "mount", "upgrade"];

const DIRECT: Record<string, UnitIcon> = {
  chariot: "chariot",
  "chariot-mount": "chariot",
  monster: "monster",
  "monstrous-mount": "monster",
  machine: "machine",
  artillery: "artillery",
  general: "general",
  hero: "hero",
  wizard: "wizard",
  "special-mount": "mount",
};

/** Má jednotka střelbu (útok "boj/střelba", např. "3/1")? */
export function hasShooting(unit: Pick<Unit, "attacks">): boolean {
  return unit.attacks.includes("/");
}

export function unitIcon(unit: Pick<Unit, "type" | "attacks">): UnitIcon {
  if (unit.type === "infantry") return hasShooting(unit) ? "shootingInfantry" : "infantry";
  if (unit.type === "cavalry") return hasShooting(unit) ? "shootingCavalry" : "cavalry";
  return DIRECT[unit.type] ?? "upgrade";
}
