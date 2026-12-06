/** Jedna jednotka/postava v armádě, volitelně s nosičem (mount) a přídavkem (addon). */
export interface ArmyEntry {
  unit: string;
  /** id nosiče a/ou přídavku (max. jeden od každého druhu). */
  extras?: string[];
  /** id předmětů (item-…): obecné magické předměty z balíčku i armádní vylepšení. */
  items?: string[];
}

export interface ArmyList {
  armyId: string;
  /** Odkaz na datový balíček "id@verze", podle kterého byla armáda sestavena (např. "wmr-official@2.26"). */
  pack: string;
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
