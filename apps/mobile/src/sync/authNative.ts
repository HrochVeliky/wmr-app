import { DRIVE_SCOPE } from "@wmr/core";
import { GoogleOneTapSignIn, isErrorWithCode, isSuccessResponse, statusCodes } from "react-native-nitro-google-signin";
import { GOOGLE_WEB_CLIENT_ID } from "../config.ts";
import { AuthCancelledError, AuthRequiredError } from "./auth.ts";
import type { GoogleAuth } from "./auth.ts";

/**
 * Android (a později iOS): react-native-nitro-google-signin – Credential Manager pro přihlášení
 * a AuthorizationClient pro access token se scope drive.appdata. Token obnovuje knihovna sama.
 */
export function nativeAuth(): GoogleAuth {
  let configured = false;
  let lastToken: string | null = null;
  const setup = () => {
    if (configured) return;
    GoogleOneTapSignIn.configure({ webClientId: GOOGLE_WEB_CLIENT_ID, scopes: [DRIVE_SCOPE] });
    configured = true;
  };
  const needsAuth = (e: unknown) => isErrorWithCode(e) && (e.code === statusCodes.SIGN_IN_REQUIRED || e.code === statusCodes.IN_PROGRESS);

  return {
    async connect() {
      setup();
      let res = await GoogleOneTapSignIn.signIn();
      if (!isSuccessResponse(res)) res = await GoogleOneTapSignIn.presentExplicitSignIn();
      if (!isSuccessResponse(res)) throw new AuthCancelledError("cancelled");
      const user = GoogleOneTapSignIn.getCurrentUser();
      if (!user?.scopes.includes(DRIVE_SCOPE)) {
        try {
          const auth = await GoogleOneTapSignIn.requestScopes([DRIVE_SCOPE]);
          if (!auth.accessToken) throw new AuthCancelledError("scope not granted");
        } catch (e) {
          if (isErrorWithCode(e) && e.code === statusCodes.SIGN_IN_CANCELLED) throw new AuthCancelledError("cancelled");
          throw e;
        }
      }
      return { email: res.data?.user.email ?? user?.user.email ?? null };
    },
    async getToken(refresh, interactive) {
      setup();
      if (refresh && lastToken) await GoogleOneTapSignIn.clearCachedAccessToken(lastToken).catch(() => {});
      try {
        lastToken = (await GoogleOneTapSignIn.getTokens()).accessToken;
        return lastToken;
      } catch (e) {
        if (!needsAuth(e)) throw e;
        if (!interactive) throw new AuthRequiredError("sign-in needed");
        await this.connect();
        lastToken = (await GoogleOneTapSignIn.getTokens()).accessToken;
        return lastToken;
      }
    },
    async disconnect(revoke, email) {
      setup();
      if (revoke && email) await GoogleOneTapSignIn.revokeAccess(email).catch(() => {});
      await GoogleOneTapSignIn.signOut().catch(() => {});
      lastToken = null;
    },
  };
}
