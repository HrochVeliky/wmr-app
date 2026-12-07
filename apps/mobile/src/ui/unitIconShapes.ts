// Generováno z návrhu ikon (/mnt/project-files/unit-icons/icons.py), mřížka 24×24.
// Barvy jsou jména z palety appky: ink = text, accent = karmín, gold = zlatá, field = plocha pod ikonou.
import type { UnitIcon } from "@wmr/core";

export type IconColor = "ink" | "accent" | "gold" | "field" | "none";
export interface IconShape {
  el: "path" | "circle" | "rect" | "g";
  d?: string;
  cx?: number;
  cy?: number;
  r?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  rx?: number;
  transform?: string;
  fill?: IconColor;
  stroke?: IconColor;
  strokeWidth?: number;
  strokeLinecap?: "round" | "butt";
  strokeLinejoin?: "round";
  children?: IconShape[];
}

export const UNIT_ICON_SHAPES: Record<UnitIcon | "flying", IconShape[]> = {
  infantry: [
    {el: "path", d: "M18.5 22V5", stroke: "gold", strokeWidth: 1.8, strokeLinecap: "round"},
    {el: "path", d: "M18.5 1.5L20.6 6.2H16.4Z", fill: "ink"},
    {el: "path", d: "M3.5 7.5H14.5V13C14.5 17 12 19.6 9 21C6 19.6 3.5 17 3.5 13Z", fill: "ink"},
    {el: "circle", cx: 9, cy: 13.2, r: 2.2, fill: "gold"},
  ],
  shootingInfantry: [
    {el: "path", d: "M6 2.5C13.5 5 13.5 19 6 21.5", fill: "none", stroke: "ink", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round"},
    {el: "path", d: "M6 2.5V21.5", stroke: "ink", strokeWidth: 0.9},
    {el: "path", d: "M2.5 12H18", stroke: "gold", strokeWidth: 1.8, strokeLinecap: "round"},
    {el: "path", d: "M22 12L17 9.2V14.8Z", fill: "accent"},
    {el: "path", d: "M2.5 12L1 9.8M2.5 12L1 14.2M4.5 12L3 9.8M4.5 12L3 14.2", stroke: "accent", strokeWidth: 1.1, strokeLinecap: "round"},
  ],
  cavalry: [
    {el: "path", d: "M15.5 2.2L14 5.2C10 5.6 6.4 8.4 4.3 12.8L2.6 16.3C2.2 17.6 3 18.8 4.4 18.8C5.3 18.8 5.9 18.3 6.4 17.6L8 15.3C8.8 14.4 10 14.2 11 14.6L10 21.8H20.4C21.2 17 21.2 12 20.2 8.6C19.6 6.6 18.6 5.2 17.6 4.4L17.8 1.8L16.6 3.4Z", fill: "ink"},
    {el: "circle", cx: 10.6, cy: 9.4, r: 1.15, fill: "field"},
    {el: "path", d: "M14.6 5.6C17 7 18.6 10.6 18.8 14", fill: "none", stroke: "accent", strokeWidth: 1.6, strokeLinecap: "round"},
  ],
  shootingCavalry: [
    {el: "g", transform: "translate(-1.4 0) scale(.94)", children: [{el: "path", d: "M15.5 2.2L14 5.2C10 5.6 6.4 8.4 4.3 12.8L2.6 16.3C2.2 17.6 3 18.8 4.4 18.8C5.3 18.8 5.9 18.3 6.4 17.6L8 15.3C8.8 14.4 10 14.2 11 14.6L10 21.8H20.4C21.2 17 21.2 12 20.2 8.6C19.6 6.6 18.6 5.2 17.6 4.4L17.8 1.8L16.6 3.4Z", fill: "ink"}, {el: "circle", cx: 10.6, cy: 9.4, r: 1.15, fill: "field"}, {el: "path", d: "M14.6 5.6C17 7 18.6 10.6 18.8 14", fill: "none", stroke: "accent", strokeWidth: 1.6, strokeLinecap: "round"}]},
    {el: "circle", cx: 18.6, cy: 18.6, r: 5.2, fill: "field"},
    {el: "path", d: "M14.6 22.4L21.4 15.6", stroke: "gold", strokeWidth: 1.6, strokeLinecap: "round"},
    {el: "path", d: "M23 14L18.8 15.2L21.8 18.2Z", fill: "accent"},
    {el: "path", d: "M14.6 22.4L14.4 20.4M14.6 22.4L16.6 22.6", stroke: "accent", strokeWidth: 1.1, strokeLinecap: "round"},
  ],
  chariot: [
    {el: "path", d: "M1.5 9.5H8", stroke: "gold", strokeWidth: 1.8, strokeLinecap: "round"},
    {el: "path", d: "M7 7.5H17.5L20.5 4.5V12.5H8.5Z", fill: "ink"},
    {el: "circle", cx: 14, cy: 16, r: 5.6, fill: "field", stroke: "ink", strokeWidth: 2},
    {el: "path", d: "M14 10.4V21.6M8.4 16H19.6M10 12L18 20M18 12L10 20", stroke: "ink", strokeWidth: 1.1},
    {el: "circle", cx: 14, cy: 16, r: 1.6, fill: "accent"},
  ],
  monster: [
    {el: "path", d: "M5 3.5C9.5 7 11 12.5 9.5 20.5", fill: "none", stroke: "ink", strokeWidth: 2.6, strokeLinecap: "round", strokeLinejoin: "round"},
    {el: "path", d: "M11 2.5C15.5 6.5 17 12 15.5 21", fill: "none", stroke: "accent", strokeWidth: 2.6, strokeLinecap: "round", strokeLinejoin: "round"},
    {el: "path", d: "M17 3.5C21 7 22 12.5 21 19.5", fill: "none", stroke: "ink", strokeWidth: 2.6, strokeLinecap: "round", strokeLinejoin: "round"},
  ],
  flying: [
    {el: "path", d: "M2 20C4.5 11.5 10.5 5 22 2.5C21.6 5.4 20 7.6 17.8 9C19.4 9 20.6 8.7 21.4 8.2C20.2 11.4 17.6 13.4 14.8 14C16.2 14.3 17.4 14.2 18.4 13.8C16.4 17 13 18.6 9.8 18.8C10.8 19.4 11.8 19.6 12.8 19.6C9.6 21.4 5.8 21.6 2 20Z", fill: "ink"},
    {el: "path", d: "M3.6 19C7 13 12 8 19.6 4.6", stroke: "gold", strokeWidth: 1.5, fill: "none", strokeLinecap: "round"},
    {el: "path", d: "M9.6 13.4L14.4 15.6M7 16.2L10.6 17.8M12.4 10.6L18 12", stroke: "field", strokeWidth: 1, strokeLinecap: "round"},
  ],
  machine: [
    {el: "path", d: "M10.3 2h3.4l.5 2.6 1.6.7 2.2-1.5 2.4 2.4-1.5 2.2.7 1.6 2.6.5v3.4l-2.6.5-.7 1.6 1.5 2.2-2.4 2.4-2.2-1.5-1.6.7-.5 2.6h-3.4l-.5-2.6-1.6-.7-2.2 1.5-2.4-2.4 1.5-2.2-.7-1.6L2 13.7v-3.4l2.6-.5.7-1.6-1.5-2.2 2.4-2.4 2.2 1.5 1.6-.7z", fill: "ink"},
    {el: "circle", cx: 12, cy: 12, r: 4.3, fill: "field"},
    {el: "circle", cx: 12, cy: 12, r: 2.3, fill: "accent"},
  ],
  artillery: [
    {el: "path", d: "M3 13.5L18.6 5.2C19.8 4.6 21.3 5.1 21.8 6.3C22.3 7.4 21.8 8.6 20.7 9.1L5.2 16.3C4 16.8 2.7 16.3 2.3 15.2C2 14.5 2.3 13.9 3 13.5Z", fill: "ink"},
    {el: "path", d: "M19.2 5.6L20.8 9", stroke: "gold", strokeWidth: 1.4},
    {el: "circle", cx: 9, cy: 16.5, r: 4.6, fill: "field", stroke: "ink", strokeWidth: 2},
    {el: "circle", cx: 9, cy: 16.5, r: 1.5, fill: "accent"},
    {el: "path", d: "M1.5 21.5H22.5", stroke: "ink", strokeWidth: 1.6, strokeLinecap: "round"},
  ],
  general: [
    {el: "path", d: "M3 8L7.5 12L12 4.5L16.5 12L21 8L19.3 17.5H4.7Z", fill: "gold", stroke: "ink", strokeWidth: 1.4, strokeLinejoin: "round"},
    {el: "rect", x: 4.3, y: 18.6, width: 15.4, height: 2.8, rx: 0.8, fill: "ink"},
    {el: "circle", cx: 12, cy: 13.2, r: 1.7, fill: "accent"},
    {el: "circle", cx: 3, cy: 8, r: 1.3, fill: "ink"},
    {el: "circle", cx: 21, cy: 8, r: 1.3, fill: "ink"},
    {el: "circle", cx: 12, cy: 4, r: 1.3, fill: "ink"},
  ],
  hero: [
    {el: "path", d: "M12 1L14.8 4.4V14.6H9.2V4.4Z", fill: "ink"},
    {el: "path", d: "M12 4V13.6", stroke: "field", strokeWidth: 1},
    {el: "path", d: "M5 15.4H19", stroke: "gold", strokeWidth: 2.6, strokeLinecap: "round"},
    {el: "path", d: "M12 16.6V20.2", stroke: "ink", strokeWidth: 2.6, strokeLinecap: "round"},
    {el: "circle", cx: 12, cy: 21.3, r: 1.9, fill: "accent"},
  ],
  wizard: [
    {el: "path", d: "M13 1.5C11.5 5 9.5 10 7.5 16.5H17.5C17 12 16.2 8.5 17.8 6C16 5.6 14.2 4 13 1.5Z", fill: "ink"},
    {el: "path", d: "M2 19C2 17.2 6.5 16 12.5 16C18.5 16 23 17.2 23 19C23 20.8 18.5 21.8 12.5 21.8C6.5 21.8 2 20.8 2 19Z", fill: "ink"},
    {el: "path", d: "M7.4 16.4C10.6 15.8 14.8 15.8 17.6 16.4", stroke: "gold", strokeWidth: 1.6},
    {el: "path", d: "M12.4 8.2L13 9.9L14.8 9.9L13.3 11L13.9 12.7L12.4 11.6L10.9 12.7L11.5 11L10 9.9L11.8 9.9Z", fill: "gold"},
  ],
  mount: [
    {el: "path", d: "M7.6 3.2C4.8 5.6 3.6 9 4.4 12.8C5.2 17 8.4 20.4 12 20.4C15.6 20.4 18.8 17 19.6 12.8C20.4 9 19.2 5.6 16.4 3.2", fill: "none", stroke: "ink", strokeWidth: 4, strokeLinecap: "round"},
    {el: "circle", cx: 5.9, cy: 8.4, r: 0.95, fill: "gold"},
    {el: "circle", cx: 18.1, cy: 8.4, r: 0.95, fill: "gold"},
    {el: "circle", cx: 6.6, cy: 14.4, r: 0.95, fill: "gold"},
    {el: "circle", cx: 17.4, cy: 14.4, r: 0.95, fill: "gold"},
    {el: "circle", cx: 12, cy: 20.4, r: 1.1, fill: "accent"},
  ],
  upgrade: [
    {el: "path", d: "M12 2L21 12L12 22L3 12Z", fill: "ink"},
    {el: "path", d: "M12 7.5V16.5M7.5 12H16.5", stroke: "gold", strokeWidth: 2.2, strokeLinecap: "round"},
  ],
};
