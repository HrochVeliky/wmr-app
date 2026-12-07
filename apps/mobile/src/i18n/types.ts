/** Jazyky uživatelského rozhraní. Herní data (jednotky, pravidla) zůstávají v angličtině jako v knihách. */
export const LANGUAGES = ["cs", "en"] as const;
export type Language = (typeof LANGUAGES)[number];

/** Text se zástupnými místy {název}, nebo tvary podle počtu ({count}). */
export type Plural = { one: string; few?: string; other: string };
export type Message = string | Plural;
