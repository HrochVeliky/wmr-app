/** Jedna jednotka/postava v armádě, volitelně s nosičem (mount) a přídavkem (addon). */
export interface ArmyEntry {
  unit: string;
  /** id nosiče a/ou přídavku (max. jeden od každého druhu). */
  extras?: string[];
  /** id předmětů (item-…): obecné magické předměty z balíčku i armádní vylepšení. */
  items?: string[];
}

/**
 * Uložená armáda. Metadata (rules, armies, createdAt) říkají, podle jakých dat armáda vznikla,
 * aby šla později převést na nové verze pravidel a armád.
 */
export interface ArmyList {
  armyId: string;
  /** Balíček pravidel "id@verze", podle kterého byla armáda sestavena (např. "wmr-rules@2.1.0"). */
  rules: string;
  /** Balíček armád "id@verze", podle kterého byla armáda sestavena (např. "wmr-armies@2.26"). */
  armies: string;
  /** Kdy byla armáda vytvořena: ISO 8601 v UTC s přesností na sekundy ("2026-12-07T07:41:55Z"). */
  createdAt: string;
  /** Kdy byla armáda naposledy uložena se změnou (stejný formát). Nesdílí se v kódu armády. */
  updatedAt?: string;
  /** Kdy byla armáda naimportována do tohoto zařízení ze sdíleného kódu nebo zálohy (stejný formát). Nesdílí se v kódu armády; u vlastních armád chybí. */
  importedAt?: string;
  /** Maximální body armády (např. 1000, 2000, 1500). */
  size: number;
  name: string;
  entries: ArmyEntry[];
  /** Najaté Regiments of Renown (id z `regiments` datového balíčku). */
  regiments?: string[];
}

export type IssueCode =
  | "UNKNOWN_UNIT"
  | "EXTRA_NOT_ALLOWED"
  | "EXTRA_DUPLICATE_KIND"
  | "OVER_POINTS"
  | "BELOW_MIN"
  | "ABOVE_MAX"
  | "GENERAL_COUNT"
  | "ABSOLUTE_MAX"
  | "REQUIRES"
  | "COMBINED_MAX"
  | "REGIMENT_UNKNOWN"
  | "REGIMENT_NOT_ALLOWED"
  | "REGIMENT_DUPLICATE"
  | "REGIMENT_LIMIT"
  | "REGIMENT_EXCLUDED"
  | "REGIMENT_NO_SLOT"
  | "ITEM_UNKNOWN"
  | "ITEM_NOT_ALLOWED"
  | "ITEM_LIMIT"
  | "ITEM_DUPLICATE";

export interface Issue {
  code: IssueCode;
  unitId?: string;
  entry?: number;
  required?: number;
  actual?: number;
  /** Anglická zpráva pro ladění; UI má překládat podle code + parametrů. */
  message: string;
}
