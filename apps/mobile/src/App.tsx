import { useEffect, useMemo, useState } from "react";
import { BUNDLED_ARMIES, BUNDLED_RULES } from "@wmr/data";
import type { DataPack } from "@wmr/data";
import { armyPoints, packContext, resolveArmy } from "@wmr/core";
import type { ArmyList } from "@wmr/core";
import { useDataPacks } from "./hooks/useDataPacks.ts";
import { BuilderScreen } from "./screens/BuilderScreen.tsx";
import { PlayScreen } from "./screens/PlayScreen.tsx";
import { loadArmies, saveArmies } from "./storage.ts";
import { newList } from "./util.ts";

export default function App() {
  const [saved, setSaved] = useState<ArmyList[]>([]);
  const [current, setCurrent] = useState<ArmyList>(() => newList(BUNDLED_RULES, BUNDLED_ARMIES));
  const [status, setStatus] = useState("");
  // "build" = sestavování armády, "play" = rychlý náhled statistik a pravidel během hry.
  const [view, setView] = useState<"build" | "play">("build");
  // Stav formulářů sestavení; je tady, aby přežil přepnutí na přehled pro hru.
  const [itemsOpen, setItemsOpen] = useState<number | null>(null);
  const [output, setOutput] = useState("");
  const [importText, setImportText] = useState("");
  const [packText, setPackText] = useState("");

  const packs = useDataPacks(setStatus);

  useEffect(() => {
    loadArmies().then(setSaved);
  }, []);

  // Armáda se vždy počítá podle balíčků pravidel a armád, ke kterým je připnutá (když jsou nainstalované).
  const resolved = useMemo(() => resolveArmy(current, packs.installed, packs.active), [current, packs.installed, packs.active]);
  const def = resolved.def ?? resolved.armies.armies[0]!;
  const ctx = useMemo(() => packContext(resolved.rules, resolved.armies), [resolved.rules, resolved.armies]);
  const points = armyPoints(def, current, ctx);

  const update = (patch: Partial<ArmyList>) => setCurrent((c) => ({ ...c, ...patch }));
  const persist = async (list: ArmyList[]) => {
    setSaved(list);
    await saveArmies(list);
  };
  // Prázdná rozpracovaná armáda přejde na nový balíček; neprázdná zůstane připnutá k původnímu.
  const activate = (p: DataPack) =>
    packs.activate(p, () => {
      if (current.entries.length > 0) return;
      const rules = p.type === "rules" ? p : packs.active.rules;
      const armies = p.type === "armies" ? p : packs.active.armies;
      const armyId = armies.armies.some((a) => a.id === current.armyId) ? current.armyId : undefined;
      setCurrent(newList(rules, armies, armyId, current.size));
    });

  if (view === "play") {
    return <PlayScreen current={current} def={def} resolved={resolved} ctx={ctx} points={points} onBack={() => setView("build")} />;
  }

  return (
    <BuilderScreen
      current={current}
      setCurrent={setCurrent}
      update={update}
      resolved={resolved}
      def={def}
      ctx={ctx}
      points={points}
      packs={packs}
      onActivate={activate}
      saved={saved}
      persist={persist}
      status={status}
      setStatus={setStatus}
      ui={{ itemsOpen, setItemsOpen, output, setOutput, importText, setImportText, packText, setPackText }}
      onPlay={() => setView("play")}
    />
  );
}
