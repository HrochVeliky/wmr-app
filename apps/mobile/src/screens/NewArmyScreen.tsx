import { useMemo, useState } from "react";
import { Pressable, View } from "react-native";
import { packRef } from "@wmr/core";
import { useNav } from "../nav.tsx";
import { useSettings } from "../settings.tsx";
import { useAppData } from "../state.tsx";
import { armyColor, FONTS, RADIUS } from "../theme.ts";
import { BottomAction, Body, Button, Field, Pill, Row, Screen, SectionTitle, TopBar, Txt } from "../ui/kit.tsx";
import { newList, SIZES, sortArmies } from "../util.ts";

/** Nová armáda: název, velikost hry a výběr armády z aktivního balíčku armád. */
export function NewArmyScreen() {
  const { t, colors, settings } = useSettings();
  const nav = useNav();
  const app = useAppData();
  const { armies, rules } = app.packs.active;
  const [name, setName] = useState("");
  const [size, setSize] = useState(2000);
  const [custom, setCustom] = useState("");
  const [armyId, setArmyId] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortArmies(armies.armies, settings.armyOrder, settings.armiesLanguage).filter((a) => !q || a.name.toLowerCase().includes(q));
  }, [armies, query, settings.armyOrder, settings.armiesLanguage]);

  const customSize = Number.parseInt(custom, 10);
  const finalSize = custom ? customSize : size;
  const valid = armyId !== null && Number.isFinite(finalSize) && finalSize > 0;

  const create = () => {
    if (!valid) return;
    const id = app.create({ ...newList(rules, armies, armyId, finalSize), name: name.trim() || t("new.defaultName") });
    nav.replace({ name: "army", id, tab: "roster" });
  };

  return (
    <Screen>
      <TopBar title={t("new.title")} />
      <Body bottom={24} gap={14}>
        <Field label={t("new.name")} value={name} onChange={setName} placeholder={t("new.defaultName")} />
        <View style={{ gap: 6 }}>
          <SectionTitle title={t("new.size")} />
          <Row>
            {SIZES.map((s) => (
              <Pill
                key={s}
                label={String(s)}
                active={!custom && size === s}
                onPress={() => {
                  setSize(s);
                  setCustom("");
                }}
              />
            ))}
          </Row>
          <Field value={custom} onChange={(v) => setCustom(v.replace(/[^0-9]/g, ""))} placeholder={t("new.other")} />
        </View>
        <View style={{ gap: 8 }}>
          <SectionTitle title={t("new.army")} right={t("new.armyCount", { count: armies.armies.length, pack: packRef(armies) })} />
          <Field value={query} onChange={setQuery} placeholder={t("new.searchArmy")} search />
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {list.map((a) => {
              const active = a.id === armyId;
              return (
                <Pressable
                  key={a.id}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  onPress={() => setArmyId(a.id)}
                  style={{
                    flexBasis: "47%",
                    flexGrow: 1,
                    minHeight: 54,
                    borderRadius: RADIUS,
                    borderWidth: active ? 2 : 1,
                    borderColor: active ? colors.accent : colors.border,
                    backgroundColor: active ? colors.badBg : colors.card,
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 8,
                    paddingHorizontal: 10,
                  }}
                >
                  <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: armyColor(a.id), alignItems: "center", justifyContent: "center" }}>
                    <Txt color="#F4ECDC" style={{ fontFamily: FONTS.display, fontSize: 14 }}>
                      {a.name.charAt(0)}
                    </Txt>
                  </View>
                  <Txt v={active ? "bold" : "medium"} style={{ flex: 1 }}>
                    {a.name}
                  </Txt>
                </Pressable>
              );
            })}
          </View>
        </View>
      </Body>
      <BottomAction>
        <Button label={t("new.create")} variant="primary" onPress={create} disabled={!valid} style={{ flex: 1 }} />
      </BottomAction>
    </Screen>
  );
}
