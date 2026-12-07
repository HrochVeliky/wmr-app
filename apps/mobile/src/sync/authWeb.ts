import { DRIVE_SCOPE } from "@wmr/core";
import { GOOGLE_WEB_CLIENT_ID } from "../config.ts";
import { AuthCancelledError, AuthRequiredError } from "./auth.ts";
import type { GoogleAuth } from "./auth.ts";

/**
 * Web: Google Identity Services, token model (bez vlastního serveru). Access token platí asi hodinu
 * a obnovit ho jde jen po akci uživatele (vyskakovací okno), proto ho držíme v sessionStorage
 * a po vypršení appka ukáže „Přihlásit znovu“.
 */
const SCRIPT = "https://accounts.google.com/gsi/client";
const TOKEN_KEY = "wmr.sync.webToken";

interface TokenResponse {
  access_token?: string;
  expires_in?: number;
  error?: string;
}
interface TokenClient {
  requestAccessToken(overrides?: { prompt?: string; login_hint?: string }): void;
  callback: (r: TokenResponse) => void;
  error_callback?: (e: { type?: string }) => void;
}
interface Gis {
  accounts: {
    oauth2: {
      initTokenClient(config: { client_id: string; scope: string; callback: (r: TokenResponse) => void; error_callback?: (e: { type?: string }) => void }): TokenClient;
      revoke(token: string, done?: () => void): void;
    };
  };
}

let loading: Promise<Gis> | null = null;
function loadGis(): Promise<Gis> {
  const g = (globalThis as { google?: Gis }).google;
  if (g?.accounts?.oauth2) return Promise.resolve(g);
  loading ??= new Promise<Gis>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SCRIPT;
    s.async = true;
    s.onload = () => resolve((globalThis as { google?: Gis }).google!);
    s.onerror = () => {
      loading = null;
      reject(new Error("Google sign-in could not be loaded"));
    };
    document.head.appendChild(s);
  });
  return loading;
}

function stored(): { token: string; exp: number } | null {
  try {
    const t = JSON.parse(sessionStorage.getItem(TOKEN_KEY) ?? "null") as { token: string; exp: number } | null;
    return t && t.exp > Date.now() + 60_000 ? t : null;
  } catch {
    return null;
  }
}

export function webAuth(): GoogleAuth {
  let client: TokenClient | null = null;

  const request = async (prompt: string, hint?: string): Promise<string> => {
    const gis = await loadGis();
    return new Promise<string>((resolve, reject) => {
      const done = (r: TokenResponse) => {
        if (!r.access_token) return reject(new AuthCancelledError(r.error ?? "cancelled"));
        sessionStorage.setItem(TOKEN_KEY, JSON.stringify({ token: r.access_token, exp: Date.now() + (r.expires_in ?? 3600) * 1000 }));
        resolve(r.access_token);
      };
      const fail = () => reject(new AuthCancelledError("popup closed"));
      client ??= gis.accounts.oauth2.initTokenClient({ client_id: GOOGLE_WEB_CLIENT_ID, scope: DRIVE_SCOPE, callback: done, error_callback: fail });
      client.callback = done;
      client.error_callback = fail;
      client.requestAccessToken({ prompt, ...(hint ? { login_hint: hint } : {}) });
    });
  };

  return {
    async connect() {
      await request("");
      return { email: null };
    },
    async getToken(refresh, interactive) {
      const t = stored();
      if (t && !refresh) return t.token;
      sessionStorage.removeItem(TOKEN_KEY);
      if (!interactive) throw new AuthRequiredError("sign-in needed");
      return request("");
    },
    async disconnect(revoke) {
      const t = stored();
      sessionStorage.removeItem(TOKEN_KEY);
      if (revoke && t) {
        const gis = await loadGis().catch(() => null);
        gis?.accounts.oauth2.revoke(t.token);
      }
    },
  };
}
