import { cs } from "./cs.ts";
import { en } from "./en.ts";
import type { MessageKey } from "./en.ts";
import type { Language, Message, Plural } from "./types.ts";

export type Params = Record<string, string | number>;
export const MESSAGES: Record<Language, Record<MessageKey, Message>> = { cs, en };

/** Tvar podle počtu: čeština 1 / 2–4 / ostatní, angličtina 1 / ostatní. */
export function pluralForm(lang: Language, n: number, p: Plural): string {
  const abs = Math.abs(n);
  if (abs === 1) return p.one;
  if (lang === "cs" && Number.isInteger(abs) && abs >= 2 && abs <= 4) return p.few ?? p.other;
  return p.other;
}

/** Přeloží klíč a dosadí {zástupná} místa; chybějící parametr nechá viditelný, ať se chyba pozná. */
export function translate(lang: Language, key: MessageKey, params: Params = {}): string {
  const msg = MESSAGES[lang][key] ?? en[key];
  const text = typeof msg === "string" ? msg : pluralForm(lang, Number(params.count ?? 0), msg);
  return text.replace(/\{(\w+)\}/g, (m, name: string) => (name in params ? String(params[name]) : m));
}

/** Jazyk z nastavení zařízení: čeština pro cs/sk, jinak angličtina. */
export function languageFromLocale(locale: string | undefined): Language {
  const l = (locale ?? "").toLowerCase();
  return l.startsWith("cs") || l.startsWith("sk") ? "cs" : "en";
}

/** Placeholdery použité v textu (pro test shody překladů). */
export function placeholders(msg: Message): string[] {
  const texts = typeof msg === "string" ? [msg] : [msg.one, msg.few ?? "", msg.other];
  return [...new Set(texts.flatMap((t) => [...t.matchAll(/\{(\w+)\}/g)].map((m) => m[1]!)))].sort();
}
