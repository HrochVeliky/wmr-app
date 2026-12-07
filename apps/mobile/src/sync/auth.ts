import { Platform } from "react-native";

/**
 * Přihlášení Googlem pro synchronizaci (scope drive.appdata). Implementace je zvlášť pro web
 * (Google Identity Services, načte se až při použití) a Android (react-native-nitro-google-signin);
 * načítá se líně, aby appka bez zapnuté synchronizace s Googlem vůbec nekomunikovala.
 */
export interface GoogleAuth {
  /**
   * Interaktivní přihlášení a souhlas se scope (volat po klepnutí uživatele).
   * Vrací e-mail účtu, pokud je znám. Zrušení vyhodí AuthCancelledError.
   */
  connect(): Promise<{ email: string | null }>;
  /**
   * Access token. `refresh` = předchozí dostal 401. `interactive` = smí ukázat okno Googlu
   * (jen po klepnutí uživatele); jinak vyhodí AuthRequiredError, když je potřeba přihlášení.
   */
  getToken(refresh: boolean, interactive: boolean): Promise<string>;
  /** Odhlášení; `revoke` = i odebrat appce přístup k účtu. */
  disconnect(revoke: boolean, email: string | null): Promise<void>;
}

/** Je potřeba se znovu přihlásit (vypršelo přihlášení, odvolaný přístup). */
export class AuthRequiredError extends Error {}
/** Uživatel přihlášení zrušil. */
export class AuthCancelledError extends Error {}

let impl: GoogleAuth | null = null;

export function googleAuth(): GoogleAuth {
  if (!impl) {
    // Líné require: modul pro jinou platformu se nikdy nespustí (Metro vyhodnocuje moduly až při require).
    impl = Platform.OS === "web" ? (require("./authWeb.ts") as typeof import("./authWeb.ts")).webAuth() : (require("./authNative.ts") as typeof import("./authNative.ts")).nativeAuth();
  }
  return impl;
}
