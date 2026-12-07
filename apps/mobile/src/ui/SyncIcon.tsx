import { Pressable } from "react-native";
import { useSettings } from "../settings.tsx";
import { useAppData } from "../state.tsx";
import type { SavedArmy } from "../storage.ts";
import { Icon } from "./Icon.tsx";
import type { IconName } from "./Icon.tsx";

/** Stav synchronizace jedné armády (jen když je synchronizace zapnutá). */
export function useArmySyncState(army: SavedArmy): { icon: IconName; label: string; problem: boolean } | null {
  const app = useAppData();
  const { t } = useSettings();
  const { enabled, status } = app.sync;
  if (!enabled) return null;
  if (status === "offline" || status === "auth" || status === "error" || status === "newer") {
    const msg = status === "offline" ? t("sync.offline") : status === "auth" ? t("sync.authNeeded") : status === "newer" ? t("sync.newer") : t("sync.error");
    return { icon: "cloudOff", label: `${app.isSynced(army) ? t("armies.synced") : t("armies.syncPending")}. ${msg}`, problem: !app.isSynced(army) };
  }
  if (app.isSynced(army)) return { icon: "cloudCheck", label: t("armies.synced"), problem: false };
  return { icon: "cloudUp", label: status === "syncing" ? t("sync.syncing") : t("armies.syncPending"), problem: false };
}

/** Malá ikona mráčku; klepnutí ukáže krátké vysvětlení stavu. */
export function SyncIcon({ army, color, size = 20 }: { army: SavedArmy; color: string; size?: number }) {
  const app = useAppData();
  const state = useArmySyncState(army);
  if (!state) return null;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={state.label} onPress={() => app.notify(state.label)} hitSlop={10} style={{ padding: 6 }}>
      <Icon name={state.icon} size={size} color={color} />
    </Pressable>
  );
}
