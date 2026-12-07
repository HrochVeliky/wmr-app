/**
 * Vizuální styl appky. Dvě palety: "parchment" (pergamen a inkoust jako tištěné knihy armád)
 * a "night" (tmavá na hru při slabém světle). Vlastní styl, bez artworku a značky Games Workshop.
 */
export interface Palette {
  dark: boolean;
  /** Pozadí obrazovky. */
  bg: string;
  /** Karty a vstupní pole. */
  card: string;
  /** Rámečky karet. */
  border: string;
  /** Jemné výplně (stepper, štítky). */
  subtle: string;
  text: string;
  muted: string;
  /** Hlavní akce (tlačítka "Přidat", "Vytvořit"). */
  accent: string;
  onAccent: string;
  /** Ozdobné linky a ukazatel bodů. */
  gold: string;
  /** Horní a dolní lišta. */
  bar: string;
  onBar: string;
  onBarMuted: string;
  /** Vybraná záložka v liště. */
  barActive: string;
  okText: string;
  okBg: string;
  badText: string;
  badBg: string;
  warnText: string;
  warnBg: string;
  /** Ztlumené (nedostupné) prvky. */
  disabled: string;
}

export const PALETTES: Record<"parchment" | "night", Palette> = {
  parchment: {
    dark: false,
    bg: "#F4ECDC",
    card: "#FBF7EE",
    border: "#D9C9A8",
    subtle: "#E6D9BD",
    text: "#2A2118",
    muted: "#6B5B45",
    accent: "#8B1E1E",
    onAccent: "#FBF7EE",
    gold: "#A07A2C",
    bar: "#2A2118",
    onBar: "#F4ECDC",
    onBarMuted: "#CDBE9F",
    barActive: "#E8C977",
    okText: "#1F5A2C",
    okBg: "#DDEBD9",
    badText: "#8B1E1E",
    badBg: "#F3D9D3",
    warnText: "#6B3A00",
    warnBg: "#F5E6C4",
    disabled: "#B9AC92",
  },
  night: {
    dark: true,
    bg: "#16120E",
    card: "#221C16",
    border: "#3E342A",
    subtle: "#2E261F",
    text: "#EDE3CF",
    muted: "#B5A68C",
    accent: "#B3392F",
    onAccent: "#FFF5EA",
    gold: "#C9A24E",
    bar: "#0E0B08",
    onBar: "#EDE3CF",
    onBarMuted: "#A8997F",
    barActive: "#E8C977",
    okText: "#9ED3A6",
    okBg: "#1F3324",
    badText: "#F2A69B",
    badBg: "#4A1E1A",
    warnText: "#F0CF8A",
    warnBg: "#3E2F12",
    disabled: "#5A4E40",
  },
};

/** Názvy písem tak, jak je registruje useFonts v App.tsx. */
export const FONTS = {
  display: "Cinzel_700Bold",
  displaySemi: "Cinzel_600SemiBold",
  body: "AlegreyaSans_400Regular",
  bodyMedium: "AlegreyaSans_500Medium",
  bodyBold: "AlegreyaSans_700Bold",
};

/** Minimální velikost dotykové plochy. */
export const TOUCH = 44;
export const RADIUS = 10;

/** Barva odznaku armády (kruh s iniciálou) – stabilní podle id armády. */
const ARMY_COLORS = ["#8B1E1E", "#2E4A6B", "#3E5A2A", "#5A4632", "#4A3F5C", "#7A5A1E", "#4A2430", "#2E5A4F", "#6B2E5A", "#3A4A5A"];
export function armyColor(armyId: string): string {
  let h = 0;
  for (const ch of armyId) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return ARMY_COLORS[h % ARMY_COLORS.length]!;
}
