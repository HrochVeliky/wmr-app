// Materiály ke hře (záložka Ke hře): pomocné funkce nad RulesPack.aids.
import type { AidRow, AidTable, GameAids, RulesPack } from "@wmr/data";

/** Materiály ke hře z balíčku pravidel; starší balíčky je nemají (prázdný přehled i seznam tabulek). */
export function gameAids(rules: RulesPack): GameAids {
  return rules.aids ?? { source: { book: "", version: "" }, overview: [], tables: [] };
}

/**
 * Text prvního sloupce řádku: u tabulek s hodem rozsah ("1–2", "6", "0 a méně" jako "≤ 0", "5 a více" jako "5+"),
 * jinak `value` z dat.
 */
export function aidRowLabel(row: AidRow): string {
  const { min, max } = row;
  if (min === undefined && max === undefined) return row.value ?? "";
  if (min === undefined) return `≤ ${max}`;
  if (max === undefined) return `${min}+`;
  return min === max ? `${min}` : `${min}–${max}`;
}

/** Řádek tabulky s hodem pro daný výsledek (po úpravě); u tabulek bez hodu undefined. */
export function aidRowFor(table: AidTable, total: number): AidRow | undefined {
  if (!table.dice) return undefined;
  return table.rows.find((r) => (r.min === undefined || total >= r.min) && (r.max === undefined || total <= r.max));
}
