import type { ArmiesPack, ArmiesTranslation, ArmyText, DataPack, LanguageCode, RulesPack, RulesTranslation } from "./types.ts";

/** Kód jazyka podle BCP 47 v jednoduché podobě: "cs", "de", "pt-BR". */
export const LANGUAGE_RE = /^[a-z]{2,3}(-[A-Z]{2})?$/;
/** Výchozí jazyk dat; je přímo v balíčku, ne v překladech. */
export const BASE_LANGUAGE = "en";
const MAX_TEXT = 4000;

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/**
 * Všechny přeložitelné anglické texty balíčku jako cesta → text, např.
 * "armies.empire.units.unit-halberdiers.name" nebo "items.item-sword-of-might.summary".
 * Cesta odpovídá struktuře souboru s překladem.
 */
export function translatableTexts(pack: DataPack): Map<string, string> {
  const m = new Map<string, string>();
  const put = (path: string, v: string | undefined) => {
    if (typeof v === "string" && v.length > 0) m.set(path, v);
  };
  put("name", pack.name);
  if (pack.type === "rules") {
    for (const it of pack.items.items) {
      put(`items.${it.id}.name`, it.name);
      put(`items.${it.id}.summary`, it.summary);
    }
    if (pack.withdrawal) {
      put("withdrawal.title", pack.withdrawal.title);
      put("withdrawal.summary", pack.withdrawal.summary);
    }
    for (const r of pack.magic?.rules ?? []) {
      put(`magic.rules.${r.id}.title`, r.title);
      put(`magic.rules.${r.id}.summary`, r.summary);
    }
    for (const s of pack.aids?.overview ?? []) {
      const p = `aids.overview.${s.id}`;
      put(`${p}.title`, s.title);
      for (const l of s.lines) put(`${p}.lines.${l.id}`, l.text);
    }
    for (const tb of pack.aids?.tables ?? []) {
      const p = `aids.tables.${tb.id}`;
      put(`${p}.title`, tb.title);
      put(`${p}.when`, tb.when);
      put(`${p}.valueLabel`, tb.valueLabel);
      put(`${p}.modifier.label`, tb.modifier?.label);
      for (const r of tb.rows) {
        put(`${p}.rows.${r.id}.title`, r.title);
        put(`${p}.rows.${r.id}.text`, r.text);
        put(`${p}.rows.${r.id}.value`, r.value);
      }
      for (const n of tb.notes ?? []) put(`${p}.notes.${n.id}`, n.text);
    }
    return m;
  }
  for (const a of pack.armies) {
    const p = `armies.${a.id}`;
    put(`${p}.name`, a.name);
    for (const u of a.units) {
      put(`${p}.units.${u.id}.name`, u.name);
      put(`${p}.units.${u.id}.notes`, u.notes);
    }
    for (const r of a.rules) {
      put(`${p}.rules.${r.id}.title`, r.title);
      put(`${p}.rules.${r.id}.summary`, r.summary);
    }
    for (const it of a.items ?? []) {
      put(`${p}.items.${it.id}.name`, it.name);
      put(`${p}.items.${it.id}.summary`, it.summary);
    }
    for (const sp of a.spells ?? []) {
      put(`${p}.spells.${sp.id}.name`, sp.name);
      put(`${p}.spells.${sp.id}.summary`, sp.summary);
    }
  }
  for (const u of pack.regiments?.units ?? []) {
    put(`regiments.units.${u.id}.name`, u.name);
    put(`regiments.units.${u.id}.notes`, u.notes);
    put(`regiments.units.${u.id}.countsAsText`, u.countsAsText);
  }
  for (const r of pack.regiments?.rules ?? []) {
    put(`regiments.rules.${r.id}.title`, r.title);
    put(`regiments.rules.${r.id}.summary`, r.summary);
  }
  return m;
}

/** Přeložené texty jako cesta → text; neplatná struktura se hlásí do `errors`. */
function flatten(input: Record<string, unknown>, errors: string[]): Map<string, string> {
  const m = new Map<string, string>();
  const walk = (v: unknown, path: string) => {
    if (typeof v === "string") {
      if (v.trim().length === 0) errors.push(`${path}: empty text (leave it out to fall back to English)`);
      else if (v.length > MAX_TEXT) errors.push(`${path}: text longer than ${MAX_TEXT} characters`);
      else m.set(path, v);
    } else if (isObj(v)) {
      for (const [k, x] of Object.entries(v)) walk(x, path ? `${path}.${k}` : k);
    } else errors.push(`${path}: must be a text or an object`);
  };
  for (const [k, v] of Object.entries(input)) if (k !== "language" && k !== "languageName") walk(v, k);
  return m;
}

/**
 * Kontrola jednoho překladu proti hotovému balíčku: kód jazyka, jméno jazyka a že každý přeložený text
 * má anglický protějšek (neznámá id a pole jsou chyba). Prázdný seznam = OK.
 */
export function validateTranslation(input: unknown, pack: DataPack, language?: LanguageCode): string[] {
  if (!isObj(input)) return ["translation is not an object"];
  const e: string[] = [];
  const lang = input.language;
  const at = typeof lang === "string" ? lang : "?";
  if (typeof lang !== "string" || !LANGUAGE_RE.test(lang)) e.push(`${at}: language must be a code like "cs" or "pt-BR"`);
  else if (lang === BASE_LANGUAGE) e.push(`${at}: English is the base language of the data, it is not a translation`);
  if (language !== undefined && lang !== language) e.push(`${at}: language does not match its key or file name (${language})`);
  if (typeof input.languageName !== "string" || input.languageName.trim().length === 0 || input.languageName.length > 40) e.push(`${at}: languageName must be 1-40 characters`);
  const errs: string[] = [];
  const texts = flatten(input, errs);
  e.push(...errs.map((m) => `${at}: ${m}`));
  const base = translatableTexts(pack);
  for (const path of texts.keys()) if (!base.has(path)) e.push(`${at}: ${path} has no English text in ${pack.id} (unknown id or field)`);
  return e;
}

/** Kontrola všech překladů hotového balíčku (součást validatePack). */
export function translationsErrors(pack: DataPack): string[] {
  const t: unknown = (pack as { translations?: unknown }).translations;
  if (t === undefined) return [];
  if (!isObj(t)) return ["pack.translations must be an object keyed by language"];
  return Object.entries(t).flatMap(([lang, tr]) => validateTranslation(tr, pack, lang).map((m) => `translations.${m}`));
}

/** Kolik anglických textů balíčku má překlad v daném jazyce. */
export function translationCoverage(pack: DataPack, language: LanguageCode): { translated: number; total: number } {
  const base = translatableTexts(pack);
  const tr = (pack.translations as Record<string, RulesTranslation | ArmiesTranslation> | undefined)?.[language];
  if (!tr) return { translated: 0, total: base.size };
  const texts = flatten(tr as unknown as Record<string, unknown>, []);
  let translated = 0;
  for (const path of texts.keys()) if (base.has(path)) translated++;
  return { translated, total: base.size };
}

/** Jazyky balíčku: vždy "en" a za ním přeložené, seřazené. */
export function packLanguages(pack: DataPack): LanguageCode[] {
  return [BASE_LANGUAGE, ...Object.keys(pack.translations ?? {}).filter((l) => l !== BASE_LANGUAGE).sort()];
}

/** Jména jazyků balíčku v daném jazyce (pro výběr v Nastavení). */
export function packLanguageNames(pack: DataPack): Record<LanguageCode, string> {
  const names: Record<LanguageCode, string> = { [BASE_LANGUAGE]: "English" };
  for (const [l, t] of Object.entries((pack.translations ?? {}) as Record<string, RulesTranslation | ArmiesTranslation>)) names[l] = t.languageName;
  return names;
}

/** Překlady přiložené k balíčku pravidel (ze souborů i18n/<jazyk>.json). */
export function withRulesTranslations(pack: RulesPack, list: RulesTranslation[]): RulesPack {
  if (!list.length) return pack;
  return { ...pack, translations: Object.fromEntries(list.map((t) => [t.language, t])) };
}

/**
 * Překlady balíčku armád s `extends`: ze základního balíčku se převezmou překlady armád, které vlastní balíček
 * nepřepsal (u přepsané armády by mohly být zastaralé), a překlady Regiments, pokud vlastní balíček nemá svoje.
 * Vlastní překlady (stejný jazyk) pak nahradí převzaté po celých armádách.
 */
export function withArmiesTranslations(pack: ArmiesPack, own: ArmiesTranslation[], base?: ArmiesPack, ownArmyIds: string[] = [], ownRegiments = false): ArmiesPack {
  const out: Record<string, ArmiesTranslation> = {};
  const replaced = new Set(ownArmyIds);
  for (const [lang, t] of Object.entries(base?.translations ?? {})) {
    // převzaté texty jen pro to, co v hotovém balíčku zůstalo (doplněk mohl kouzlo odebrat)
    const armies = Object.fromEntries(
      Object.entries(t.armies ?? {})
        .filter(([id]) => !replaced.has(id))
        .map(([id, a]) => {
          const def = pack.armies.find((x) => x.id === id);
          const keep = <T>(m: Record<string, T> | undefined, list: { id: string }[] | undefined) =>
            m ? Object.fromEntries(Object.entries(m).filter(([k]) => list?.some((x) => x.id === k))) : undefined;
          if (!def) return [id, a];
          const spells = keep(a.spells, def.spells);
          const { spells: _s, ...rest } = a;
          return [id, { ...rest, ...(spells && Object.keys(spells).length ? { spells } : {}) }];
        }),
    );
    out[lang] = {
      language: lang,
      languageName: t.languageName,
      ...(Object.keys(armies).length ? { armies } : {}),
      ...(!ownRegiments && t.regiments ? { regiments: t.regiments } : {}),
    };
  }
  for (const t of own) {
    const prev = out[t.language];
    // po armádách; u armády ze základu (doplněk) se vlastní texty přidají k převzatým po jednotkách, pravidlech, předmětech a kouzlech
    const armies: Record<string, ArmyText> = { ...(prev?.armies ?? {}) };
    for (const [id, a] of Object.entries(t.armies ?? {})) {
      const p = armies[id];
      armies[id] = p
        ? {
            ...p,
            ...a,
            ...(p.units || a.units ? { units: { ...p.units, ...a.units } } : {}),
            ...(p.rules || a.rules ? { rules: { ...p.rules, ...a.rules } } : {}),
            ...(p.items || a.items ? { items: { ...p.items, ...a.items } } : {}),
            ...(p.spells || a.spells ? { spells: { ...p.spells, ...a.spells } } : {}),
          }
        : a;
    }
    const regiments = t.regiments ?? prev?.regiments;
    out[t.language] = {
      language: t.language,
      languageName: t.languageName,
      ...(t.name ? { name: t.name } : {}),
      ...(Object.keys(armies).length ? { armies } : {}),
      ...(regiments ? { regiments } : {}),
    };
  }
  if (!Object.keys(out).length) {
    const { translations: _drop, ...rest } = pack;
    return rest;
  }
  return { ...pack, translations: out };
}
