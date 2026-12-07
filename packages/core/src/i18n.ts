// Výběr jazyka herních dat. Angličtina je přímo v balíčku, ostatní jazyky v pack.translations.
// localizePack vrátí kopii balíčku, ve které jsou texty v daném jazyce a chybějící zůstanou anglicky;
// id, čísla a pravidla se nemění, takže uložené armády (jen id) fungují v každém jazyce.
import { BASE_LANGUAGE, packLanguageNames, packLanguages } from "@wmr/data";
import type { AidSection, AidSectionText, AidTable, AidTableText, ArmiesPack, ArmyDefinition, ArmyText, DataPack, Item, ItemText, LanguageCode, RegimentUnit, RuleText, RulesPack, SpecialRule, Spell, SpellText, Unit, UnitText } from "@wmr/data";

export { BASE_LANGUAGE, packLanguages, packLanguageNames };

const pick = (t: string | undefined, en: string): string => (t && t.trim().length > 0 ? t : en);
const pickOpt = (t: string | undefined, en: string | undefined): string | undefined => (en === undefined ? undefined : pick(t, en));

function unitText<U extends Unit>(u: U, t: UnitText | undefined): U {
  if (!t) return u;
  const out = { ...u, name: pick(t.name, u.name) };
  if (u.notes !== undefined) out.notes = pick(t.notes, u.notes);
  if ("countsAsText" in u) (out as unknown as RegimentUnit).countsAsText = pick(t.countsAsText, (u as unknown as RegimentUnit).countsAsText);
  return out;
}

function ruleText(r: SpecialRule, t: RuleText | undefined): SpecialRule {
  if (!t) return r;
  const out: SpecialRule = { ...r, summary: pick(t.summary, r.summary) };
  const title = pickOpt(t.title, r.title);
  if (title !== undefined) out.title = title;
  return out;
}

function itemText(it: Item, t: ItemText | undefined): Item {
  if (!t) return it;
  const out: Item = { ...it, name: pick(t.name, it.name) };
  const summary = pickOpt(t.summary, it.summary);
  if (summary !== undefined) out.summary = summary;
  return out;
}

function aidSectionText(s: AidSection, t: AidSectionText | undefined): AidSection {
  if (!t) return s;
  return { ...s, title: pick(t.title, s.title), lines: s.lines.map((l) => ({ ...l, text: pick(t.lines?.[l.id], l.text) })) };
}

function aidTableText(tb: AidTable, t: AidTableText | undefined): AidTable {
  if (!t) return tb;
  const out: AidTable = {
    ...tb,
    title: pick(t.title, tb.title),
    rows: tb.rows.map((r) => {
      const rt = t.rows?.[r.id];
      const row = { ...r, title: pick(rt?.title, r.title), text: pick(rt?.text, r.text) };
      if (r.value !== undefined) row.value = pick(rt?.value, r.value);
      return row;
    }),
  };
  if (tb.when !== undefined) out.when = pick(t.when, tb.when);
  if (tb.valueLabel !== undefined) out.valueLabel = pick(t.valueLabel, tb.valueLabel);
  if (tb.modifier) out.modifier = { ...tb.modifier, label: pick(t.modifier?.label, tb.modifier.label) };
  if (tb.notes) out.notes = tb.notes.map((n) => ({ ...n, text: pick(t.notes?.[n.id], n.text) }));
  return out;
}

function spellText(sp: Spell, t: SpellText | undefined): Spell {
  if (!t) return sp;
  return { ...sp, name: pick(t.name, sp.name), summary: pick(t.summary, sp.summary) };
}

function armyText(a: ArmyDefinition, t: ArmyText | undefined): ArmyDefinition {
  if (!t) return a;
  return {
    ...a,
    name: pick(t.name, a.name),
    units: a.units.map((u) => unitText(u, t.units?.[u.id])),
    rules: a.rules.map((r) => ruleText(r, t.rules?.[r.id])),
    ...(a.items ? { items: a.items.map((it) => itemText(it, t.items?.[it.id])) } : {}),
    ...(a.spells ? { spells: a.spells.map((sp) => spellText(sp, t.spells?.[sp.id])) } : {}),
  };
}

/** Použije jazyk, pokud ho balíček má; jinak angličtinu. */
export function resolveLanguage(pack: DataPack, language: LanguageCode | undefined): LanguageCode {
  return language && packLanguages(pack).includes(language) ? language : BASE_LANGUAGE;
}

/**
 * Balíček s texty v daném jazyce. Pro angličtinu nebo jazyk, který balíček nemá, vrátí přímo vstupní balíček
 * (stejný objekt, hodí se pro memoizaci). Jinak vrátí kopii stejného typu se stejnými id; každý chybějící
 * text zůstane anglický. Výsledek se dá rovnou předat všem funkcím core (validateArmy, armyReference, …).
 */
export function localizePack<P extends DataPack>(pack: P, language: LanguageCode | undefined): P {
  const lang = resolveLanguage(pack, language);
  if (lang === BASE_LANGUAGE) return pack;
  if (pack.type === "rules") {
    const rp = pack as RulesPack;
    const t = rp.translations?.[lang];
    if (!t) return pack;
    const out: RulesPack = {
      ...rp,
      name: pick(t.name, rp.name),
      items: { ...rp.items, items: rp.items.items.map((it) => itemText(it, t.items?.[it.id])) },
      ...(rp.magic ? { magic: { ...rp.magic, rules: rp.magic.rules.map((r) => ruleText(r, t.magic?.rules?.[r.id])) } } : {}),
      ...(rp.withdrawal ? { withdrawal: { ...rp.withdrawal, title: pick(t.withdrawal?.title, rp.withdrawal.title), summary: pick(t.withdrawal?.summary, rp.withdrawal.summary) } } : {}),
      ...(rp.aids
        ? {
            aids: {
              ...rp.aids,
              overview: rp.aids.overview.map((s) => aidSectionText(s, t.aids?.overview?.[s.id])),
              tables: rp.aids.tables.map((tb) => aidTableText(tb, t.aids?.tables?.[tb.id])),
            },
          }
        : {}),
    };
    return out as P;
  }
  const ap = pack as ArmiesPack;
  const t = ap.translations?.[lang];
  if (!t) return pack;
  const out: ArmiesPack = {
    ...ap,
    name: pick(t.name, ap.name),
    armies: ap.armies.map((a) => armyText(a, t.armies?.[a.id])),
  };
  if (ap.regiments) {
    const rt = t.regiments;
    out.regiments = {
      ...ap.regiments,
      units: ap.regiments.units.map((u) => unitText(u, rt?.units?.[u.id])),
      rules: ap.regiments.rules.map((r) => ruleText(r, rt?.rules?.[r.id])),
    };
  }
  return out as P;
}
