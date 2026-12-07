import { useMemo } from "react";
import { View } from "react-native";
import { encodeArmy, packRef } from "@wmr/core";
import { useSettings } from "../settings.tsx";
import { useAppData } from "../state.tsx";
import type { ArmyView } from "../state.tsx";
import type { SavedArmy } from "../storage.ts";
import { Button, Card, SectionTitle, Txt } from "../ui/kit.tsx";
import { copyText } from "./Export.tsx";

/** Všechna metadata armády, která běžně nejsou vidět: id, data, balíčky, záloha, obsah. */
export function ArmyDetails({ saved, view }: { saved: SavedArmy; view: ArmyView }) {
  const { t, formatDateTime } = useSettings();
  const app = useAppData();
  const { list, resolved, def } = view;
  const date = (iso: string | undefined) => (iso ? `${formatDateTime(iso)} (${iso})` : "–");
  const used = (wanted: string, pack: Parameters<typeof packRef>[0]) => {
    const ref = packRef(pack);
    return ref === wanted ? wanted : `${wanted} → ${t("details.usedInstead", { ref })}`;
  };
  const items = list.entries.reduce((n, e) => n + (e.items?.length ?? 0), 0);
  const extras = list.entries.reduce((n, e) => n + (e.extras?.length ?? 0), 0);
  const code = useMemo(() => encodeArmy(list), [list]);
  const groups: { title: string; rows: [string, string][] }[] = [
    {
      title: t("details.army"),
      rows: [
        [t("details.name"), list.name],
        [t("details.armyList"), `${def.name} (${list.armyId})`],
        [t("details.size"), `${list.size} ${t("common.pointsShort")}`],
        [t("details.points"), `${view.points} ${t("common.pointsShort")}`],
      ],
    },
    {
      title: t("details.ids"),
      rows: [
        [t("details.uid"), saved.uid],
        [t("details.localId"), saved.id],
      ],
    },
    {
      title: t("details.dates"),
      rows: [
        [t("details.created"), date(list.createdAt)],
        [t("details.updated"), date(list.updatedAt)],
        [t("details.imported"), date(list.importedAt)],
      ],
    },
    {
      title: t("details.packs"),
      rows: [
        [t("details.rulesPack"), used(list.rules, resolved.rules)],
        [t("details.armiesPack"), used(list.armies, resolved.armies)],
        [t("details.compatible"), resolved.compatible ? t("details.yes") : t("details.no")],
      ],
    },
    {
      title: t("details.content"),
      rows: [
        [t("details.entries"), String(list.entries.length)],
        [t("details.extras"), String(extras)],
        [t("details.items"), String(items)],
        [t("details.regiments"), String(list.regiments?.length ?? 0)],
        [t("details.issues"), String(view.issues.length)],
      ],
    },
    {
      title: t("details.backup"),
      rows: [
        ...(app.sync.enabled ? [[t("details.syncState"), app.isSynced(saved) ? t("details.synced") : t("details.syncPending")] as [string, string]] : []),
        [t("details.backupState"), app.lastBackup ? (app.isBackedUp(saved) ? t("details.backedUp") : t("details.changedSince", { date: formatDateTime(app.lastBackup.at) })) : t("details.neverBackedUp")],
        [t("details.codeLength"), t("details.chars", { count: code.length })],
      ],
    },
  ];
  const asText = groups.map((g) => [g.title, ...g.rows.map(([k, v]) => `${k}: ${v}`)].join("\n")).join("\n\n");
  return (
    <>
      {groups.map((g) => (
        <View key={g.title} style={{ gap: 6 }}>
          <SectionTitle title={g.title} />
          <Card style={{ gap: 6 }}>
            {g.rows.map(([k, v]) => (
              <View key={k} style={{ gap: 1 }}>
                <Txt v="label">{k.toUpperCase()}</Txt>
                <Txt selectable>{v}</Txt>
              </View>
            ))}
          </Card>
        </View>
      ))}
      <Button label={t("details.copyAll")} icon="copy" onPress={() => copyText(asText, app.notify, t)} />
    </>
  );
}
