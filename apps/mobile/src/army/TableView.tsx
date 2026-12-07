import { useMemo, useState } from "react";
import { Pressable, View } from "react-native";
import { armyRoster } from "@wmr/core";
import type { RosterUnit } from "@wmr/core";
import { typeLabel } from "../labels.ts";
import { useSettings } from "../settings.tsx";
import type { ArmyView } from "../state.tsx";
import { Icon } from "../ui/Icon.tsx";
import { UnitTypeIcon } from "../ui/UnitTypeIcon.tsx";
import { Body, Card, Row, SectionTitle, Sheet, Stepper, Txt } from "../ui/kit.tsx";
import { addEntry, removeOneOf } from "./edits.ts";
import { AddUnitFab, ArmyFooter, CopyList, loadoutLabel, StatChips, UnitRules, useKeepAwake, useLimitText, useSections } from "./shared.tsx";
import type { Update } from "./shared.tsx";

/** Spodní panel s detailem jednotky: počet, statistiky, pravidla a kusy s výbavou. */
function UnitSheet({ view, r, onClose, update }: { view: ArmyView; r: RosterUnit | undefined; onClose: () => void; update: Update }) {
  const { t } = useSettings();
  const limit = useLimitText(view, r?.card.id ?? "");
  if (!r) return <Sheet visible={false} onClose={onClose}>{null}</Sheet>;
  const unit = view.def.units.find((u) => u.id === r.card.id)!;
  return (
    <Sheet visible onClose={onClose} title={r.card.name}>
      <Row style={{ flexWrap: "nowrap" }}>
        <UnitTypeIcon icon={r.card.icon} flying={r.flying} size={22} />
        <Txt v="muted" style={{ flex: 1 }}>
          {[typeLabel(t, r.card.type), r.flying ? t("unit.flying") : "", `${r.card.points} ${t("common.pointsShort")}`, limit.text].filter(Boolean).join(" · ")}
        </Txt>
        <Stepper
          value={r.copies.length}
          onMinus={() => update((l) => removeOneOf(l, r.card.id))}
          onPlus={() => update((l) => addEntry(l, unit))}
          minusLabel={t("army.remove", { name: r.card.name })}
          plusLabel={t("army.add", { name: r.card.name })}
          plusDisabled={!limit.canAdd}
        />
      </Row>
      <Row gap={4}>
        <StatChips card={r.card} />
      </Row>
      <UnitRules r={r} />
      <SectionTitle title={t("army.copies", { count: r.copies.length })} />
      <CopyList view={view} r={r} update={update} framed />
    </Sheet>
  );
}

/** Vzhled C: kompaktní tabulka statistik po sekcích; klepnutí na řádek otevře detail jednotky. */
export function TableView({ id, view, update, header }: { id: string; view: ArmyView; update: Update; header: React.ReactNode }) {
  const { t, colors } = useSettings();
  useKeepAwake();
  const roster = useMemo(() => armyRoster(view.def, view.list, view.ctx), [view]);
  const sections = useSections(roster);
  const [openId, setOpenId] = useState<string | null>(null);
  const openUnit = roster.find((r) => r.card.id === openId);
  const cols = [
    { label: t("statShort.attacks"), w: 44 },
    { label: t("statShort.hits"), w: 38 },
    { label: t("statShort.armour"), w: 52 },
    { label: t("stat.count"), w: 30 },
  ];
  const cell = (i: number) => ({ width: cols[i]!.w, textAlign: "center" as const });
  return (
    <View style={{ flex: 1 }}>
      <Body bottom={96}>
        {header}
        {view.list.entries.length === 0 && !view.list.regiments?.length && <Txt v="muted">{t("army.empty")}</Txt>}
        {sections.map(({ section, units, points }) => (
          <View key={section} style={{ gap: 6 }}>
            <SectionTitle title={t(`section.${section}` as const)} right={`${points} ${t("common.pointsShort")}`} />
            <Card style={{ padding: 0, gap: 0 }}>
              <View style={{ flexDirection: "row", paddingHorizontal: 10, paddingTop: 6 }}>
                <Txt v="label" style={{ flex: 1 }}>
                  {t("stat.unit")}
                </Txt>
                {cols.map((c, i) => (
                  <Txt key={i} v="label" style={cell(i)}>
                    {c.label}
                  </Txt>
                ))}
                <View style={{ width: 18 }} />
              </View>
              {units.map((r, k) => {
                const ch = r.card.kind === "character";
                const gear = r.loadouts.filter((l) => l.names.length);
                const nums = [...new Set(r.card.rules.flatMap((x) => (x.number !== undefined ? [`*${x.number}`] : [])))];
                const sub = [...nums, ...gear.map((l) => loadoutLabel(t, l, true))].join(" · ");
                return (
                  <Pressable
                    key={r.card.id}
                    accessibilityRole="button"
                    accessibilityLabel={r.card.name}
                    onPress={() => setOpenId(r.card.id)}
                    style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 10, paddingVertical: 8, borderTopWidth: 1, borderTopColor: k ? colors.subtle : colors.border }}
                  >
                    <View style={{ width: 30 }}>
                      <UnitTypeIcon icon={r.card.icon} flying={r.flying} size={18} />
                    </View>
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Txt v="bold" style={{ fontSize: 16 }} numberOfLines={1}>
                        {r.card.name}
                      </Txt>
                      {sub ? (
                        <Txt v="small" color={colors.warnText}>
                          {sub}
                        </Txt>
                      ) : null}
                    </View>
                    {[r.card.attacks, ch ? "-" : r.card.hits, ch ? `${t("statShort.command")} ${r.card.command}` : r.card.armour, String(r.copies.length)].map((v, i) => (
                      <Txt key={i} v={i === 3 ? "bold" : "medium"} style={[cell(i), { fontSize: 15 }]}>
                        {v}
                      </Txt>
                    ))}
                    <Icon name="chevronRight" size={18} color={colors.muted} />
                  </Pressable>
                );
              })}
            </Card>
          </View>
        ))}
        <ArmyFooter view={view} update={update} />
      </Body>
      <AddUnitFab id={id} />
      <UnitSheet view={view} r={openUnit} onClose={() => setOpenId(null)} update={update} />
    </View>
  );
}
