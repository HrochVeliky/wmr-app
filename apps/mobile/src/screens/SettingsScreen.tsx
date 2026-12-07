import { useState } from "react";
import { Pressable, View } from "react-native";
import Constants from "expo-constants";
import { BUNDLED_ARMIES, BUNDLED_RULES } from "@wmr/data";
import type { DataPack, PackType } from "@wmr/data";
import { packRef } from "@wmr/core";
import { copyText, TextBox } from "../army/ShareTab.tsx";
import { useSettings } from "../settings.tsx";
import type { AppSettings } from "../settings.tsx";
import { useAppData } from "../state.tsx";
import { exportBackup } from "../storage.ts";
import { Icon } from "../ui/Icon.tsx";
import { Accordion } from "../ui/rules.tsx";
import { Badge, BigHeader, Body, Button, Card, Field, Row, Screen, SectionTitle, Segmented, Sheet, Txt } from "../ui/kit.tsx";

// Názvy jazyků vždy v daném jazyce, aby je člověk našel i v cizím rozhraní.
const LANGUAGE_LABEL: Partial<Record<AppSettings["language"], string>> = { en: "English", cs: "Čeština" };

const BUNDLED_REFS = new Set([packRef(BUNDLED_RULES), packRef(BUNDLED_ARMIES)]);

/** Nastavení: jazyk, vzhled, datové balíčky, záloha armád a informace o appce. */
export function SettingsScreen() {
  const { t, settings, setSettings, colors } = useSettings();
  const app = useAppData();
  const { packs } = app;
  const [packText, setPackText] = useState("");
  const [backup, setBackup] = useState("");
  const [langOpen, setLangOpen] = useState(false);

  const contents = (p: DataPack) => (p.type === "armies" ? t("settings.packArmies", { count: p.armies.length }) : t("settings.packItems", { count: p.items.items.length }));
  const channel = (c: string) => (c === "stable" ? t("settings.channel.stable") : c === "experimental" ? t("settings.channel.experimental") : c);
  const version = Constants.expoConfig?.version ?? "";

  const packList = (type: PackType) =>
    packs.installed
      .filter((p) => p.type === type)
      .map((p) => {
        const ref = packRef(p);
        const isActive = ref === packRef(packs.active[type]);
        const bundled = BUNDLED_REFS.has(ref);
        return (
          <Card key={ref} style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <View style={{ flex: 1, gap: 2 }}>
              <Txt v="bold" style={{ fontSize: 16 }}>
                {p.name}
              </Txt>
              <Txt v="small" style={{ fontSize: 14 }}>
                {[ref, channel(p.channel), bundled ? t("settings.bundled") : "", contents(p)].filter(Boolean).join(" · ")}
              </Txt>
            </View>
            <View style={{ gap: 6, alignItems: "flex-end" }}>
              {isActive ? <Badge tone="ok" label={t("settings.inUse")} /> : <Button small variant="ghost" label={t("settings.use")} onPress={() => packs.activate(p)} />}
              {!bundled && !isActive && <Button small variant="danger" label={t("settings.remove")} onPress={() => packs.remove(p)} />}
            </View>
          </Card>
        );
      });

  return (
    <Screen tabs>
      <BigHeader title={t("settings.title")} />
      <Body bottom={32}>
        <SectionTitle title={t("settings.languages")} />
        <Card style={{ padding: 0 }}>
          <Pressable accessibilityRole="button" onPress={() => setLangOpen(true)} style={{ minHeight: 56, flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 12, paddingVertical: 8 }}>
            <View style={{ flex: 1 }}>
              <Txt v="bold" style={{ fontSize: 16 }}>
                {t("settings.language")}
              </Txt>
              <Txt v="small" style={{ fontSize: 14 }}>
                {t("settings.languageApp")}
              </Txt>
            </View>
            <Txt v="bold" style={{ fontSize: 16 }}>
              {LANGUAGE_LABEL[settings.language] ?? t("settings.system")}
            </Txt>
            <View style={{ transform: [{ rotate: "-90deg" }] }}>
              <Icon name="chevronDown" size={18} color={colors.muted} />
            </View>
          </Pressable>
        </Card>
        <Txt v="muted">{t("settings.languageHint")}</Txt>

        <SectionTitle title={t("settings.theme")} />
        <Segmented<AppSettings["theme"]>
          options={[
            { value: "parchment", label: t("settings.theme.parchment") },
            { value: "night", label: t("settings.theme.night") },
            { value: "system", label: t("settings.system") },
          ]}
          value={settings.theme}
          onChange={(theme) => setSettings({ theme })}
        />

        <SectionTitle title={t("settings.rules")} />
        {packList("rules")}
        <SectionTitle title={t("settings.armies")} />
        {packList("armies")}
        <Txt v="muted">{t("settings.packsHint")}</Txt>
        <Button label={t("pack.checkUpdates")} icon="refresh" onPress={packs.checkUpdates} />
        {packs.available.length > 0 && <SectionTitle title={t("settings.available")} />}
        {packs.available.map((e) => (
          <Card key={packRef(e)} style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <View style={{ flex: 1 }}>
              <Txt v="bold" style={{ fontSize: 16 }}>
                {e.name}
              </Txt>
              <Txt v="small" style={{ fontSize: 14 }}>
                {packRef(e)} · {channel(e.channel)} · {Math.round(e.bytes / 1024)} kB
              </Txt>
            </View>
            <Button small variant="ghost" icon="import" label={t("settings.downloadPack")} onPress={() => packs.install(e)} />
          </Card>
        ))}
        {packs.incompatible > 0 && <Txt v="muted">{t("settings.newerApp", { count: packs.incompatible })}</Txt>}
        <Accordion title={t("settings.custom")}>
          <Field value={packText} onChange={setPackText} placeholder={t("settings.customPlaceholder")} multiline />
          <Button label={t("settings.customImport")} disabled={!packText.trim()} onPress={() => packs.importPack(packText, () => setPackText(""))} />
        </Accordion>

        <SectionTitle title={t("settings.backup")} />
        <Card style={{ gap: 10 }}>
          <Txt v="muted">{t("settings.backupHint")}</Txt>
          {backup ? (
            <>
              <TextBox value={backup} />
              <Row>
                <Button label={t("share.copy")} icon="copy" onPress={() => copyText(backup, app.notify, t)} style={{ flex: 1 }} />
                <Button label={t("common.close")} onPress={() => setBackup("")} style={{ flex: 1 }} />
              </Row>
            </>
          ) : (
            <Button label={t("settings.backupShow")} icon="share" disabled={app.armies.length === 0} onPress={() => setBackup(exportBackup(app.armies.map((a) => a.list)))} />
          )}
        </Card>

        <Sheet visible={langOpen} onClose={() => setLangOpen(false)} title={t("settings.language")}>
          {(["en", "cs", "system"] as const).map((l) => (
            <Button
              key={l}
              label={LANGUAGE_LABEL[l] ?? t("settings.system")}
              icon={settings.language === l ? "check" : undefined}
              variant={settings.language === l ? "primary" : "secondary"}
              onPress={() => {
                setSettings({ language: l });
                setLangOpen(false);
              }}
            />
          ))}
        </Sheet>

        <SectionTitle title={t("settings.about")} />
        <Card>
          <Txt>{t("settings.aboutText", { version })}</Txt>
        </Card>
      </Body>
    </Screen>
  );
}
