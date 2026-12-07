import { useState } from "react";
import { useNav } from "../nav.tsx";
import type { ArmyTab } from "../nav.tsx";
import { useSettings } from "../settings.tsx";
import { useAppData, useArmyView } from "../state.tsx";
import { PlayTab } from "../army/PlayTab.tsx";
import { RosterTab } from "../army/RosterTab.tsx";
import { ShareTab } from "../army/ShareTab.tsx";
import { Body, Button, Field, IconButton, Pill, Row, Screen, Sheet, SubTabs, TopBar, Txt } from "../ui/kit.tsx";
import { SIZES } from "../util.ts";

/** Detail armády se záložkami Sestava / Pro hru / Sdílet a nabídkou (přejmenovat, velikost, duplikovat, smazat). */
export function ArmyScreen({ id, tab }: { id: string; tab: ArmyTab }) {
  const { t, colors } = useSettings();
  const nav = useNav();
  const app = useAppData();
  const saved = app.armies.find((a) => a.id === id);
  const view = useArmyView(saved?.list);
  const [menu, setMenu] = useState<"none" | "menu" | "rename" | "size" | "delete">("none");
  const [name, setName] = useState("");
  const [customSize, setCustomSize] = useState("");

  if (!saved || !view) {
    return (
      <Screen>
        <TopBar title="" />
        <Body>{app.loaded ? <Txt v="muted">{t("armies.noMatch")}</Txt> : null}</Body>
      </Screen>
    );
  }
  const l = saved.list;
  const close = () => setMenu("none");

  return (
    <Screen>
      <TopBar
        flat
        title={l.name}
        subtitle={t("army.subtitle", { army: view.def.name, size: l.size })}
        right={<IconButton icon="more" label={t("common.more")} onPress={() => setMenu("menu")} color={colors.onBar} />}
      />
      <SubTabs
        tabs={[
          { key: "roster" as const, label: t("army.tab.roster") },
          { key: "play" as const, label: t("army.tab.play") },
          { key: "share" as const, label: t("army.tab.share") },
        ]}
        value={tab}
        onChange={(k) => nav.replace({ name: "army", id, tab: k })}
      />
      {tab === "roster" && <RosterTab id={id} view={view} />}
      {tab === "play" && <PlayTab view={view} />}
      {tab === "share" && <ShareTab view={view} />}

      <Sheet visible={menu === "menu"} onClose={close} title={l.name}>
        <Button
          label={t("army.rename")}
          onPress={() => {
            setName(l.name);
            setMenu("rename");
          }}
        />
        <Button
          label={t("army.changeSize")}
          onPress={() => {
            setCustomSize(SIZES.includes(l.size) ? "" : String(l.size));
            setMenu("size");
          }}
        />
        <Button
          label={t("armies.duplicate")}
          icon="copy"
          onPress={() => {
            const copy = t("armies.copyName", { name: l.name });
            const newId = app.duplicate(id, copy);
            app.notify(t("armies.duplicated", { name: copy }));
            close();
            if (newId) nav.replace({ name: "army", id: newId, tab: "roster" });
          }}
        />
        <Button label={t("common.delete")} icon="trash" variant="danger" onPress={() => setMenu("delete")} />
      </Sheet>

      <Sheet visible={menu === "rename"} onClose={close} title={t("army.rename")}>
        <Field value={name} onChange={setName} label={t("new.name")} autoFocus />
        <Button
          label={t("common.close")}
          variant="primary"
          onPress={() => {
            if (name.trim()) app.update(id, { name: name.trim() });
            close();
          }}
        />
      </Sheet>

      <Sheet visible={menu === "size"} onClose={close} title={t("army.changeSize")}>
        <Row>
          {SIZES.map((s) => (
            <Pill
              key={s}
              label={String(s)}
              active={l.size === s}
              onPress={() => {
                app.update(id, { size: s });
                close();
              }}
            />
          ))}
        </Row>
        <Field value={customSize} onChange={(v) => setCustomSize(v.replace(/[^0-9]/g, ""))} placeholder={t("new.other")} />
        <Button
          label={t("common.close")}
          variant="primary"
          onPress={() => {
            const n = Number.parseInt(customSize, 10);
            if (Number.isFinite(n) && n > 0) app.update(id, { size: n });
            close();
          }}
        />
      </Sheet>

      <Sheet visible={menu === "delete"} onClose={close}>
        <Txt>{t("armies.deleteConfirm", { name: l.name })}</Txt>
        <Row>
          <Button label={t("common.cancel")} onPress={close} style={{ flex: 1 }} />
          <Button
            label={t("common.delete")}
            variant="danger"
            style={{ flex: 1 }}
            onPress={() => {
              close();
              app.notify(t("armies.deleted", { name: l.name }));
              nav.back();
              app.remove(id);
            }}
          />
        </Row>
      </Sheet>
    </Screen>
  );
}
