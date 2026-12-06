import type { ArmyEntry, ArmyList } from "./types.ts";

/**
 * Textový sdílecí kód armády – krátký, čitelný, vejde se do zprávy nebo QR kódu.
 *
 *   WMR1:<armyId>:<packId>@<packVersion>:<size>:<name>:<entries>
 *   entries = unit[+extra|+item…][*count] nebo @regiment (najatý Regiment of Renown), oddělené čárkou; předměty mají id item-…
 *
 * Příklad: WMR1:empire:wmr-official@2.26:1000:Moje%20armada:char-general+mount-griffon,unit-halberdiers*2,unit-knights*3,@unit-birdmen-of-catrazza
 *
 * Kód nese odkaz na přesný datový balíček, takže příjemce ví, jaká verze dat se použila
 * (a appka mu může nabídnout stažení, pokud ji nemá).
 */
export const SHARE_PREFIX = "WMR1";

const PACK_REF_RE = /^[a-z0-9-]+@[A-Za-z0-9][A-Za-z0-9.+-]*$/;

export function encodeArmy(list: ArmyList): string {
  // Stejné záznamy sloučíme do jednoho s počtem.
  const grouped = new Map<string, number>();
  for (const e of list.entries) {
    const key = [e.unit, ...(e.extras ?? []), ...(e.items ?? [])].join("+");
    grouped.set(key, (grouped.get(key) ?? 0) + 1);
  }
  const tokens = [...grouped].map(([k, n]) => (n > 1 ? `${k}*${n}` : k));
  for (const r of list.regiments ?? []) tokens.push(`@${r}`);
  return [SHARE_PREFIX, list.armyId, list.pack, String(list.size), encodeURIComponent(list.name), tokens.join(",")].join(":");
}

export class ShareCodeError extends Error {}

export function decodeArmy(code: string): ArmyList {
  const parts = code.trim().split(":");
  if (parts.length !== 6 || parts[0] !== SHARE_PREFIX) throw new ShareCodeError("Not a WMR1 share code");
  const [, armyId, pack, sizeStr, nameEnc, entriesStr] = parts as [string, string, string, string, string, string];

  if (!/^[a-z0-9-]+$/.test(armyId)) throw new ShareCodeError("Invalid army id");
  if (!PACK_REF_RE.test(pack)) throw new ShareCodeError("Invalid data pack reference");

  const size = Number(sizeStr);
  if (!Number.isInteger(size) || size <= 0) throw new ShareCodeError("Invalid army size");

  let name: string;
  try {
    name = decodeURIComponent(nameEnc);
  } catch {
    throw new ShareCodeError("Invalid army name");
  }

  const entries: ArmyEntry[] = [];
  const regiments: string[] = [];
  for (const token of entriesStr.split(",").filter(Boolean)) {
    if (token.startsWith("@")) {
      const id = token.slice(1);
      if (!/^[a-z0-9-]+$/.test(id)) throw new ShareCodeError(`Invalid regiment id in "${token}"`);
      regiments.push(id);
      continue;
    }
    const [ids, countStr] = token.split("*") as [string, string | undefined];
    const count = countStr === undefined ? 1 : Number(countStr);
    if (!Number.isInteger(count) || count < 1 || count > 99) throw new ShareCodeError(`Invalid count in "${token}"`);
    const [unit, ...rest] = ids.split("+") as [string, ...string[]];
    if (!/^[a-z0-9-]+$/.test(unit) || rest.some((x) => !/^[a-z0-9-]+$/.test(x))) throw new ShareCodeError(`Invalid unit id in "${token}"`);
    const extras = rest.filter((x) => !x.startsWith("item-"));
    const items = rest.filter((x) => x.startsWith("item-"));
    for (let i = 0; i < count; i++) entries.push({ unit, ...(extras.length ? { extras: [...extras] } : {}), ...(items.length ? { items: [...items] } : {}) });
  }
  return regiments.length ? { armyId, pack, size, name, entries, regiments } : { armyId, pack, size, name, entries };
}
