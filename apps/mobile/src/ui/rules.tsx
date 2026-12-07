import { useState } from "react";
import { Pressable, View } from "react-native";
import type { SpecialRule } from "@wmr/data";
import { ruleView } from "@wmr/core";
import type { ItemCard, RuleView, UnitCard } from "@wmr/core";
import { gradeLabel, typeLabel } from "../labels.ts";
import { useSettings } from "../settings.tsx";
import { RADIUS } from "../theme.ts";
import { Icon } from "./Icon.tsx";
import { Badge, Card, Row, Txt } from "./kit.tsx";
import { UnitTypeIcon } from "./UnitTypeIcon.tsx";

// Zobrazení pravidel, předmětů a karet jednotek (Pro hru, Knihovna, Přidat jednotku).

export function RuleText({ rule }: { rule: RuleView }) {
  const { t, colors } = useSettings();
  return (
    <View style={{ backgroundColor: colors.subtle, borderRadius: 8, padding: 10, gap: 2 }}>
      <Row style={{ justifyContent: "space-between", flexWrap: "nowrap" }}>
        <Txt v="bold" style={{ fontSize: 16, flexShrink: 1 }}>
          {rule.label}
        </Txt>
        {rule.page !== undefined && <Txt v="small">{t("common.page", { page: rule.page })}</Txt>}
      </Row>
      <Txt>{rule.summary}</Txt>
    </View>
  );
}

/** Pravidla podle id z definice armády. */
export function RuleList({ ids, rules }: { ids: string[]; rules: SpecialRule[] }) {
  const views = ids.flatMap((id) => {
    const r = rules.find((x) => x.id === id);
    return r ? [ruleView(r)] : [];
  });
  return (
    <View style={{ gap: 6 }}>
      {views.map((r) => (
        <RuleText key={r.id} rule={r} />
      ))}
    </View>
  );
}

/** Rozbalovací blok s nadpisem (pravidla, předměty). */
export function Accordion({ title, meta, children, initiallyOpen }: { title: string; meta?: string; children: React.ReactNode; initiallyOpen?: boolean }) {
  const { colors } = useSettings();
  const [open, setOpen] = useState(!!initiallyOpen);
  return (
    <View style={{ backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: RADIUS }}>
      <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }} onPress={() => setOpen(!open)} style={{ minHeight: 46, flexDirection: "row", alignItems: "center", paddingHorizontal: 12, gap: 8 }}>
        <Txt v="bold" style={{ flex: 1, fontSize: 16 }}>
          {title}
        </Txt>
        {meta ? <Txt v="small">{meta}</Txt> : null}
        <Icon name={open ? "chevronUp" : "chevronDown"} size={18} color={colors.muted} />
      </Pressable>
      {open && <View style={{ paddingHorizontal: 12, paddingBottom: 12, gap: 6 }}>{children}</View>}
    </View>
  );
}

export function ItemBody({ item }: { item: ItemCard }) {
  const { t } = useSettings();
  return (
    <>
      {item.carriedBy.length > 0 && <Txt v="muted">{t("play.carriedBy", { who: item.carriedBy.join(", ") })}</Txt>}
      {item.summary ? <Txt>{item.summary}</Txt> : null}
      {item.rules.map((r) => (
        <RuleText key={r.id} rule={r} />
      ))}
    </>
  );
}

export function itemMeta(t: ReturnType<typeof useSettings>["t"], item: ItemCard): string {
  const page = item.page !== undefined ? (item.rulebook ? t("common.rulebookPage", { page: item.page }) : t("common.page", { page: item.page })) : "";
  return [`${item.points} ${t("common.pointsShort")}${item.grade ? ` (${gradeLabel(t, item.grade)})` : ""}`, page].filter(Boolean).join(" · ");
}

/** Karta jednotky se statistikami a pravidly (Knihovna). */
export function UnitCardView({ card }: { card: UnitCard }) {
  const { t, colors } = useSettings();
  const cells: [string, string][] = [
    [t("stat.attacks"), card.attacks],
    [t("stat.hits"), card.hits],
    [t("stat.armour"), card.armour],
    [t("stat.command"), card.command],
    [t("stat.size"), card.unitSize],
    [t("stat.points"), String(card.points)],
  ];
  return (
    <Card style={{ gap: 8 }}>
      <Row style={{ justifyContent: "space-between", flexWrap: "nowrap" }}>
        <Row gap={8} style={{ flexShrink: 1, flexWrap: "nowrap" }}>
          <UnitTypeIcon icon={card.icon} flying={card.flying} size={22} />
          <Txt v="bold" style={{ fontSize: 18, flexShrink: 1 }}>
            {card.name}
          </Txt>
        </Row>
        <Badge label={card.flying ? `${typeLabel(t, card.type)} · ${t("unit.flying")}` : typeLabel(t, card.type)} />
      </Row>
      <View style={{ flexDirection: "row", gap: 4 }}>
        {cells.map(([k, v]) => (
          <View key={k} style={{ alignItems: "center", flexGrow: 1, flexBasis: 44, borderWidth: 1, borderColor: colors.border, borderRadius: 6, paddingVertical: 4, paddingHorizontal: 6 }}>
            <Txt v="small" style={{ fontSize: 12 }}>
              {k}
            </Txt>
            <Txt v="bold">{v}</Txt>
          </View>
        ))}
      </View>
      {card.rules.map((r) => (
        <RuleText key={r.id} rule={r} />
      ))}
    </Card>
  );
}
