import { View } from "react-native";
import { packRef } from "@wmr/core";
import { useSettings } from "../settings.tsx";
import { useAppData } from "../state.tsx";
import type { ArmyView } from "../state.tsx";
import { Button, Txt } from "../ui/kit.tsx";
import { RADIUS } from "../theme.ts";

// Upozornění, když armáda nepoužívá aktivní balíčky dat (chybí, nebo je připnutá ke starším),
// a když balíček armád neuvádí kompatibilitu s použitými pravidly.
export function PackNotice({ view, onMoveToActive }: { view: ArmyView; onMoveToActive: () => void }) {
  const { t, colors } = useSettings();
  const { packs } = useAppData();
  const { resolved, list } = view;
  const box = { backgroundColor: colors.warnBg, borderRadius: RADIUS, padding: 12, gap: 8 } as const;
  const missing = [
    ...(resolved.armiesExact ? [] : [{ wanted: resolved.wanted.armies, used: packRef(resolved.armies) }]),
    ...(resolved.rulesExact ? [] : [{ wanted: resolved.wanted.rules, used: packRef(resolved.rules) }]),
  ];
  const active = { armies: packRef(packs.active.armies), rules: packRef(packs.active.rules) };
  const pinnedElsewhere = resolved.exact && (list.armies !== active.armies || list.rules !== active.rules);
  return (
    <>
      {missing.map(({ wanted, used }) => {
        const downloadable = packs.available.find((e) => packRef(e) === wanted);
        return (
          <View key={wanted} style={box}>
            <Txt color={colors.warnText}>{t("pack.notInstalled", { wanted, used })}</Txt>
            {downloadable ? (
              <Button small label={t("pack.download", { ref: wanted })} onPress={() => packs.install(downloadable)} />
            ) : (
              <Button small label={t("pack.checkUpdates")} icon="refresh" onPress={packs.checkUpdates} />
            )}
          </View>
        );
      })}
      {!resolved.compatible && (
        <View style={box}>
          <Txt color={colors.warnText}>
            {t("pack.incompatible", {
              armies: packRef(resolved.armies),
              rules: `${resolved.armies.rulesCompat.id} ${resolved.armies.rulesCompat.versions.join(", ")}`,
              used: packRef(resolved.rules),
            })}
          </Txt>
        </View>
      )}
      {pinnedElsewhere && (
        <View style={box}>
          <Txt color={colors.warnText}>{t("pack.pinned", { armies: list.armies, rules: list.rules })}</Txt>
          <Button small label={t("pack.moveToActive", active)} onPress={onMoveToActive} />
        </View>
      )}
    </>
  );
}
