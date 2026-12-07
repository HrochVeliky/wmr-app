import { useMemo, useState } from "react";
import { Pressable, View } from "react-native";
import type { Unit } from "@wmr/data";
import { canAttach, entryPoints, offeredItems, packRef, unitAllowance } from "@wmr/core";
import { gradeLabel, issueText, SECTION_ORDER, sectionOf } from "../labels.ts";
import type { SectionKey } from "../labels.ts";
import { useNav } from "../nav.tsx";
import { useSettings } from "../settings.tsx";
import { useAppData } from "../state.tsx";
import type { ArmyView } from "../state.tsx";
import { Icon } from "../ui/Icon.tsx";
import { Badge, BottomAction, Body, Button, Card, IconButton, Pill, Row, SectionTitle, Stepper, Txt } from "../ui/kit.tsx";
import { addEntry, removeEntry, removeOneOf, toggleExtra, toggleItem, toggleRegiment } from "./edits.ts";
import { PackNotice } from "./PackNotice.tsx";

/** Statistiky jednotky na jeden řádek: "3 / 3 / 6+" nebo "Vel. 9" u postav. */
export function statLine(u: Unit, cmdLabel: string): string {
  if (u.kind === "character") return `${cmdLabel} ${u.command ?? "-"} · ${u.attacks}`;
  const armour = u.armour ? `${u.armour}+` : "-";
  return `${u.attacks} / ${u.hits ?? "-"} / ${armour}`;
}

/** Sestava armády: body a chyby, jednotky po sekcích se stepperem, možnosti jednotlivých kusů. */
export function RosterTab({ id, view }: { id: string; view: ArmyView }) {
  const { t, colors } = useSettings();
  const nav = useNav();
  const app = useAppData();
  const { list, def, ctx, points, issues } = view;
  const [open, setOpen] = useState<string | null>(null);
  const [showAllIssues, setShowAllIssues] = useState(false);
  const update = (patch: Parameters<typeof app.update>[1]) => app.update(id, patch);

  const groups = useMemo(() => {
    const present = new Set(list.entries.map((e) => e.unit));
    const units = def.units.filter((u) => present.has(u.id));
    const bySection = new Map<SectionKey, Unit[]>();
    for (const u of units) bySection.set(sectionOf(u), [...(bySection.get(sectionOf(u)) ?? []), u]);
    return SECTION_ORDER.filter((s) => bySection.has(s)).map((s) => ({ section: s, units: bySection.get(s)! }));
  }, [list.entries, def]);

  const itemNames = new Map([...(def.items ?? []), ...(ctx.items?.items ?? [])].map((i) => [i.id, i.name]));
  const extrasFor = (host: Unit) => def.units.filter((u) => (u.kind === "mount" || u.kind === "addon") && canAttach(u, host));
  const hired = (list.regiments ?? []).map((rid) => ctx.regiments?.units.find((r) => r.id === rid) ?? { id: rid, name: rid, points: 0 });
  const left = list.size - points;
  const fill = Math.min(1, points / Math.max(1, list.size));
  const shownIssues = showAllIssues ? issues : issues.slice(0, 3);
  const cmd = t("statShort.command");

  return (
    <>
      <Body bottom={24}>
        <PackNotice view={view} onMoveToActive={() => update({ rules: packRef(app.packs.active.rules), armies: packRef(app.packs.active.armies) })} />

        <Card style={{ gap: 8 }}>
          <Row style={{ justifyContent: "space-between" }}>
            <Txt v="display" style={{ fontSize: 24 }} color={left < 0 ? colors.badText : colors.text}>
              {points}
              <Txt v="muted"> / {list.size} {t("common.pointsShort")}</Txt>
            </Txt>
            {list.entries.length > 0 && (issues.length === 0 ? <Badge tone="ok" label={`✓ ${t("army.valid")}`} /> : <Badge tone="bad" label={`! ${t("army.invalid", { count: issues.length })}`} />)}
          </Row>
          <View style={{ height: 8, borderRadius: 4, backgroundColor: colors.subtle, overflow: "hidden" }}>
            <View style={{ width: `${fill * 100}%`, height: "100%", backgroundColor: left < 0 ? colors.badText : colors.gold }} />
          </View>
          <Txt v="muted">
            {t("common.units", { count: list.entries.length + hired.length })} · {left >= 0 ? t("army.remaining", { left }) : t("army.over", { over: -left })}
          </Txt>
          {list.entries.length > 0 &&
            shownIssues.map((i, k) => (
              <Row key={k} gap={6} style={{ flexWrap: "nowrap", alignItems: "flex-start" }}>
                <Icon name="alert" size={16} color={colors.badText} />
                <Txt color={colors.badText} style={{ flex: 1, fontSize: 15 }}>
                  {issueText(t, i, def, list)}
                </Txt>
              </Row>
            ))}
          {list.entries.length > 0 && issues.length > 3 && (
            <Button small variant="ghost" label={showAllIssues ? "▲" : `+${issues.length - 3}`} onPress={() => setShowAllIssues(!showAllIssues)} />
          )}
        </Card>

        {list.entries.length === 0 && hired.length === 0 && <Txt v="muted">{t("army.empty")}</Txt>}

        {groups.map(({ section, units }) => (
          <View key={section} style={{ gap: 8 }}>
            <SectionTitle
              title={t(`section.${section}` as const)}
              right={`${list.entries.filter((e) => units.some((u) => u.id === e.unit)).reduce((s, e) => s + entryPoints(def, e, ctx), 0)} ${t("common.pointsShort")}`}
            />
            {units.map((u) => {
              const entries = list.entries.map((e, i) => ({ e, i })).filter(({ e }) => e.unit === u.id);
              const allowance = unitAllowance(def, list, u.id, ctx);
              const extras = extrasFor(u);
              const isOpen = open === u.id;
              const chosen = entries.flatMap(({ e }) => [...(e.extras ?? []).map((x) => def.units.find((d) => d.id === x)?.name ?? x), ...(e.items ?? []).map((x) => itemNames.get(x) ?? x)]);
              const limit = [allowance.min !== null ? t("army.min", { n: allowance.min }) : "", allowance.max !== null ? t("army.max", { n: allowance.max }) : ""].filter(Boolean).join(" · ");
              return (
                <Card key={u.id} style={{ padding: 0 }}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 8, padding: 10, paddingLeft: 12 }}>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityState={{ expanded: isOpen }}
                      onPress={() => setOpen(isOpen ? null : u.id)}
                      style={{ flex: 1, minWidth: 0, gap: 2 }}
                    >
                      <Row gap={6} style={{ flexWrap: "nowrap" }}>
                        <Txt v="bold" numberOfLines={1} style={{ flexShrink: 1 }}>
                          {u.name}
                        </Txt>
                        <Icon name={isOpen ? "chevronUp" : "chevronDown"} size={18} color={colors.muted} />
                      </Row>
                      <Txt v="muted" style={{ fontSize: 14 }}>
                        {statLine(u, cmd)} · {u.points} {t("common.pointsShort")}
                        {limit ? ` · ${limit}` : ""}
                      </Txt>
                      {chosen.length > 0 && (
                        <Row gap={4}>
                          {chosen.map((c, k) => (
                            <Badge key={k} tone="warn" label={c} />
                          ))}
                        </Row>
                      )}
                    </Pressable>
                    <Stepper
                      value={entries.length}
                      onMinus={() => update((l) => removeOneOf(l, u.id))}
                      onPlus={() => update((l) => addEntry(l, u))}
                      minusLabel={t("army.remove", { name: u.name })}
                      plusLabel={t("army.add", { name: u.name })}
                      plusDisabled={!allowance.canAdd}
                    />
                  </View>
                  {isOpen && (
                    <View style={{ borderTopWidth: 1, borderTopColor: colors.border, padding: 12, gap: 12 }}>
                      {entries.map(({ e, i }, n) => {
                        const items = offeredItems(def, ctx, list, i);
                        return (
                          <View key={i} style={{ gap: 8, paddingTop: n ? 12 : 0, borderTopWidth: n ? 1 : 0, borderTopColor: colors.subtle }}>
                            <Row style={{ justifyContent: "space-between", flexWrap: "nowrap" }}>
                              <Txt v="bold" style={{ fontSize: 16, flexShrink: 1 }}>
                                {`${u.name} ${t("army.instance", { n: n + 1 })}`}
                                <Txt v="muted"> · {entryPoints(def, e, ctx)} {t("common.pointsShort")}</Txt>
                              </Txt>
                              <IconButton icon="trash" color={colors.badText} label={`${t("army.removeThis")} ${u.name} ${t("army.instance", { n: n + 1 })}`} onPress={() => update((l) => removeEntry(l, i))} />
                            </Row>
                            {extras.length > 0 && (
                              <>
                                <Txt v="label">{t("army.mounts").toUpperCase()}</Txt>
                                <Row gap={6}>
                                  {extras.map((x) => {
                                    const on = e.extras?.includes(x.id) ?? false;
                                    return <Pill key={x.id} label={`${on ? "✓ " : ""}${x.name} +${x.points}`} active={on} onPress={() => update((l) => toggleExtra(l, i, x))} />;
                                  })}
                                </Row>
                              </>
                            )}
                            {items.length > 0 && (
                              <>
                                <Txt v="label">{t("army.items").toUpperCase()}</Txt>
                                <Row gap={6}>
                                  {items.map(({ item, fit }) => {
                                    const on = e.items?.includes(item.id) ?? false;
                                    return (
                                      <Pill
                                        key={item.id}
                                        label={`${on ? "✓ " : ""}${item.name} +${fit.points}${fit.variant ? ` (${gradeLabel(t, fit.variant)})` : ""}`}
                                        active={on}
                                        onPress={() => update((l) => toggleItem(l, i, item.id))}
                                      />
                                    );
                                  })}
                                </Row>
                              </>
                            )}
                            {extras.length === 0 && items.length === 0 && <Txt v="muted">{t("army.noItems")}</Txt>}
                          </View>
                        );
                      })}
                      <Txt v="small">{t("army.optionsHint")}</Txt>
                    </View>
                  )}
                </Card>
              );
            })}
          </View>
        ))}

        {hired.length > 0 && (
          <View style={{ gap: 8 }}>
            <SectionTitle title={t("section.regiments")} right={`${hired.reduce((s, r) => s + r.points, 0)} ${t("common.pointsShort")}`} />
            {hired.map((r) => (
              <Card key={r.id} style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                <View style={{ flex: 1 }}>
                  <Txt v="bold">{r.name}</Txt>
                  <Txt v="muted" style={{ fontSize: 14 }}>
                    {r.points} {t("common.pointsShort")}
                  </Txt>
                </View>
                <IconButton icon="trash" color={colors.badText} label={`${t("army.removeThis")} ${r.name}`} onPress={() => update((l) => toggleRegiment(l, r.id))} />
              </Card>
            ))}
          </View>
        )}
      </Body>
      <BottomAction>
        <Button label={t("army.addUnit")} icon="plus" variant="primary" style={{ flex: 1 }} onPress={() => nav.push({ name: "addUnit", id })} />
      </BottomAction>
    </>
  );
}
