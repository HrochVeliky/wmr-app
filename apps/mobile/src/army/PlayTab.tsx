import { useEffect, useMemo } from "react";
import { ScrollView, View } from "react-native";
import { activateKeepAwakeAsync, deactivateKeepAwake } from "expo-keep-awake";
import { armyReference } from "@wmr/core";
import { useSettings } from "../settings.tsx";
import type { ArmyView } from "../state.tsx";
import { Accordion, ItemBody, itemMeta, RuleText } from "../ui/rules.tsx";
import { Badge, Body, Card, Row, SectionTitle, Txt } from "../ui/kit.tsx";
import { typeLabel } from "../labels.ts";

/** Přehled pro hru: kompaktní tabulka statistik, pravidla jednotek, předměty a armádní pravidla. Obrazovka nezhasíná. */
export function PlayTab({ view }: { view: ArmyView }) {
  // Obrazovka během hry nezhasne; v prohlížeči bez podpory Wake Lock se tiše nic nestane.
  useEffect(() => {
    const tag = "wmr-play";
    activateKeepAwakeAsync(tag).catch(() => {});
    return () => {
      Promise.resolve()
        .then(() => deactivateKeepAwake(tag))
        .catch(() => {});
    };
  }, []);
  const { t, colors } = useSettings();
  const ref = useMemo(() => armyReference(view.def, view.list, view.ctx), [view]);
  const cols: { key: string; label: string; w: number }[] = [
    { key: "attacks", label: t("statShort.attacks"), w: 52 },
    { key: "hits", label: t("statShort.hits"), w: 44 },
    { key: "armour", label: t("statShort.armour"), w: 44 },
    { key: "command", label: t("statShort.command"), w: 40 },
    { key: "count", label: t("stat.count"), w: 34 },
  ];
  const cell = (w: number) => ({ width: w, textAlign: "center" as const });

  return (
    <Body bottom={32}>
      <Row gap={6}>
        <Badge label={t("common.units", { count: ref.cards.reduce((s, c) => s + c.count, 0) })} />
        <Badge label={t("play.awake")} />
        <Badge label={t("common.offline")} />
      </Row>
      {ref.cards.length === 0 && <Txt v="muted">{t("play.empty")}</Txt>}

      {ref.cards.length > 0 && (
        <>
          <SectionTitle title={t("play.stats")} />
          <Card style={{ padding: 0 }}>
            <ScrollView horizontal contentContainerStyle={{ flexGrow: 1 }}>
              <View style={{ flex: 1, minWidth: 330 }}>
                <View style={{ flexDirection: "row", paddingHorizontal: 10, paddingVertical: 6 }}>
                  <Txt v="label" style={{ flex: 1 }}>
                    {t("stat.unit")}
                  </Txt>
                  {cols.map((c) => (
                    <Txt key={c.key} v="label" style={cell(c.w)}>
                      {c.label}
                    </Txt>
                  ))}
                </View>
                {ref.cards.map((c) => (
                  <View key={c.id} style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 10, paddingVertical: 7, borderTopWidth: 1, borderTopColor: colors.subtle }}>
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Txt v="bold" style={{ fontSize: 15 }} numberOfLines={1}>
                        {c.name}
                      </Txt>
                      <Txt v="small" numberOfLines={1}>
                        {c.regiment ? t("play.regiment") : typeLabel(t, c.type)}
                      </Txt>
                    </View>
                    {[c.attacks, c.hits, c.armour, c.command, String(c.count)].map((v, i) => (
                      <Txt key={i} v={i === 4 ? "bold" : "medium"} style={[cell(cols[i]!.w), { fontSize: 15 }]}>
                        {v}
                      </Txt>
                    ))}
                  </View>
                ))}
              </View>
            </ScrollView>
          </Card>
        </>
      )}

      {ref.cards.some((c) => c.rules.length) && <SectionTitle title={t("play.rules")} />}
      {ref.cards
        .filter((c) => c.rules.length)
        .map((c) => (
          <Accordion key={c.id} title={c.name} meta={c.rules.map((r) => (r.number !== undefined ? `*${r.number}` : "")).join(" ")}>
            {c.rules.map((r) => (
              <RuleText key={r.id} rule={r} />
            ))}
          </Accordion>
        ))}

      {ref.items.length > 0 && <SectionTitle title={t("play.items")} />}
      {ref.items.map((it) => (
        <Accordion key={it.id} title={it.name} meta={itemMeta(t, it)}>
          <ItemBody item={it} />
        </Accordion>
      ))}

      {ref.armyRules.length > 0 && <SectionTitle title={t("play.armyRules")} />}
      {ref.armyRules.map((r) => (
        <Accordion key={r.id} title={r.label} meta={r.page !== undefined ? t("common.page", { page: r.page }) : undefined}>
          <Txt>{r.summary}</Txt>
        </Accordion>
      ))}

      <Txt v="small" style={{ textAlign: "center", marginTop: 8 }}>
        {t("common.summaryNote")}
      </Txt>
    </Body>
  );
}
