import type { ReactElement } from "react";
import { View } from "react-native";
import Svg, { Circle, G, Path, Rect } from "react-native-svg";
import type { UnitIcon } from "@wmr/core";
import { useSettings } from "../settings.tsx";
import { UNIT_ICON_SHAPES } from "./unitIconShapes.ts";
import type { IconColor, IconShape } from "./unitIconShapes.ts";

/** Kreslí jednu ikonu z UNIT_ICON_SHAPES barvami aktuální palety (Pergamen i Noc). */
function Glyph({ name, size, background }: { name: UnitIcon | "flying"; size: number; background: string }) {
  const { colors } = useSettings();
  const paint: Record<IconColor, string> = { ink: colors.text, accent: colors.accent, gold: colors.gold, field: background, none: "none" };
  const draw = (s: IconShape, key: number): ReactElement => {
    const common = {
      fill: s.fill ? paint[s.fill] : s.el === "g" ? undefined : "none",
      stroke: s.stroke ? paint[s.stroke] : undefined,
      strokeWidth: s.strokeWidth,
      strokeLinecap: s.strokeLinecap,
      strokeLinejoin: s.strokeLinejoin,
      transform: s.transform,
    };
    switch (s.el) {
      case "g":
        return <G key={key} {...common}>{(s.children ?? []).map(draw)}</G>;
      case "path":
        return <Path key={key} {...common} d={s.d ?? ""} />;
      case "circle":
        return <Circle key={key} {...common} cx={s.cx} cy={s.cy} r={s.r} />;
      case "rect":
        return <Rect key={key} {...common} x={s.x} y={s.y} width={s.width} height={s.height} rx={s.rx} />;
    }
  };
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {UNIT_ICON_SHAPES[name].map(draw)}
    </Svg>
  );
}

/**
 * Ikona typu jednotky (viz unitIcon v @wmr/core) a u létajících jednotek navíc malé křídlo.
 * background: barva plochy pod ikonou (na "vyřezané" detaily kresby), výchozí je barva karty.
 */
export function UnitTypeIcon({ icon, flying = false, size = 20, background }: { icon: UnitIcon; flying?: boolean; size?: number; background?: string }) {
  const { colors } = useSettings();
  const bg = background ?? colors.card;
  const wing = Math.round(size * 0.65);
  return (
    <View
      style={{ flexDirection: "row", alignItems: "flex-start", width: flying ? size + wing - 2 : size, height: size }}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Glyph name={icon} size={size} background={bg} />
      {flying ? (
        <View style={{ marginLeft: -2, marginTop: -2 }}>
          <Glyph name="flying" size={wing} background={bg} />
        </View>
      ) : null}
    </View>
  );
}
