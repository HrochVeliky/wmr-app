import { test } from "node:test";
import assert from "node:assert/strict";
import { BUNDLED_ARMIES, BUNDLED_RULES, findArmy } from "@wmr/data";
import { validateArmy, armyPoints, decodeArmy, encodeArmy, packContext, ShareCodeError } from "../src/index.ts";
import type { ArmyList, ArmyEntry } from "../src/index.ts";

const empire = findArmy(BUNDLED_ARMIES, "empire")!;

const list = (size: number, entries: ArmyEntry[]): ArmyList => ({
  armyId: "empire",
  rules: "wmr-rules@2.1.0",
  armies: "wmr-armies@2.26",
  createdAt: "2026-12-07T07:41:55Z",
  size,
  name: "Test",
  entries,
});
const rep = (unit: string, n: number): ArmyEntry[] => Array.from({ length: n }, () => ({ unit }));
const codes = (l: ArmyList) => validateArmy(empire, l).map((i) => i.code);

// General 125 + 2 Halberdiers 90 + 2 Crossbowmen 110 + 3 Knights 330 + Wizard 45 = 700
const base1000 = (): ArmyEntry[] => [
  { unit: "char-general" },
  ...rep("unit-halberdiers", 2),
  ...rep("unit-crossbowmen", 2),
  ...rep("unit-knights", 3),
  { unit: "char-wizard" },
];

test("data: Empire is loaded", () => {
  assert.ok(empire);
  assert.equal(empire.units.length, 15);
});

test("valid 1000 point army", () => {
  const l = list(1000, base1000());
  assert.equal(armyPoints(empire, l), 700);
  assert.deepEqual(validateArmy(empire, l), []);
});

test("over points limit", () => {
  const l = list(1000, [...base1000(), ...rep("unit-knights", 3)]); // 700 + 330 = 1030
  assert.deepEqual(codes(l), ["OVER_POINTS"]);
});

test("missing minimum of Halberdiers", () => {
  const l = list(1000, [{ unit: "char-general" }, { unit: "unit-halberdiers" }, ...rep("unit-crossbowmen", 2)]);
  assert.deepEqual(codes(l), ["BELOW_MIN"]);
});

test("minimums scale with each full 1000 points", () => {
  // 2000 pt army needs 4 Halberdiers and 4 Crossbowmen
  const l = list(2000, [{ unit: "char-general" }, ...rep("unit-halberdiers", 3), ...rep("unit-crossbowmen", 4)]);
  const issues = validateArmy(empire, l);
  assert.equal(issues.length, 1);
  assert.equal(issues[0]!.unitId, "unit-halberdiers");
  assert.equal(issues[0]!.required, 4);
});

test("1500 points uses the 1000 point limits", () => {
  const l = list(1500, [{ unit: "char-general" }, ...rep("unit-halberdiers", 2), ...rep("unit-crossbowmen", 2)]);
  assert.deepEqual(validateArmy(empire, l), []);
  const tooMany = list(1500, [...l.entries, ...rep("unit-pistoliers", 5)]); // max 4 per 1000
  assert.ok(codes(tooMany).includes("ABOVE_MAX"));
});

test("below 1000 points ignores minimums", () => {
  const l = list(500, [{ unit: "char-general" }, { unit: "unit-knights" }]);
  assert.deepEqual(validateArmy(empire, l), []);
});

test("exactly one General", () => {
  assert.ok(codes(list(1000, rep("unit-halberdiers", 2))).includes("GENERAL_COUNT"));
  const two = list(2000, [{ unit: "char-general" }, { unit: "char-general" }, ...rep("unit-halberdiers", 4), ...rep("unit-crossbowmen", 4)]);
  assert.ok(codes(two).includes("GENERAL_COUNT"));
});

test("Handgunners count toward the Crossbowmen minimum (one per 1000)", () => {
  const l = list(1000, [{ unit: "char-general" }, ...rep("unit-halberdiers", 2), { unit: "unit-crossbowmen" }, { unit: "unit-handgunners" }]);
  assert.deepEqual(validateArmy(empire, l), []);
  // two Handgunners and no Crossbowmen: only one credit per 1000
  const l2 = list(1000, [{ unit: "char-general" }, ...rep("unit-halberdiers", 2), ...rep("unit-handgunners", 2)]);
  assert.deepEqual(codes(l2), ["BELOW_MIN"]);
});

test("Skirmishers: allowed on infantry, not on Flagellants or cavalry", () => {
  const ok = list(1000, [{ unit: "char-general" }, { unit: "unit-halberdiers", extras: ["unit-skirmishers"] }, { unit: "unit-halberdiers" }, ...rep("unit-crossbowmen", 2)]);
  assert.deepEqual(validateArmy(empire, ok), []);
  assert.equal(armyPoints(empire, ok), 125 + 45 + 20 + 45 + 110);

  const onFlag = list(1000, [...ok.entries, { unit: "unit-flagellants", extras: ["unit-skirmishers"] }]);
  assert.ok(codes(onFlag).includes("EXTRA_NOT_ALLOWED"));
  const onKnights = list(1000, [...ok.entries, { unit: "unit-knights", extras: ["unit-skirmishers"] }]);
  assert.ok(codes(onKnights).includes("EXTRA_NOT_ALLOWED"));
});

test("Griffon on a character, but not on troops; one mount per character", () => {
  const base = [{ unit: "unit-halberdiers" }, { unit: "unit-halberdiers" }, ...rep("unit-crossbowmen", 2)];
  assert.deepEqual(validateArmy(empire, list(1000, [{ unit: "char-general", extras: ["mount-griffon"] }, ...base])), []);
  assert.ok(codes(list(1000, [{ unit: "char-general" }, { unit: "unit-knights", extras: ["mount-griffon"] }, ...base])).includes("EXTRA_NOT_ALLOWED"));
  assert.ok(codes(list(1000, [{ unit: "char-general", extras: ["mount-griffon", "mount-war-altar"] }, ...base])).includes("EXTRA_DUPLICATE_KIND"));
});

test("War Altar needs Flagellants and a Wizard", () => {
  const base = [{ unit: "char-general" }, { unit: "unit-halberdiers" }, { unit: "unit-halberdiers" }, ...rep("unit-crossbowmen", 2)];
  const without = list(1000, [...base, { unit: "char-wizard", extras: ["mount-war-altar"] }]);
  assert.ok(codes(without).includes("REQUIRES"));
  const withFlag = list(1000, [...base, { unit: "unit-flagellants" }, { unit: "char-wizard", extras: ["mount-war-altar"] }]);
  assert.deepEqual(validateArmy(empire, withFlag), []);
  const onGeneral = list(1000, [{ unit: "char-general", extras: ["mount-war-altar"] }, ...base.slice(1), { unit: "unit-flagellants" }]);
  assert.ok(codes(onGeneral).includes("EXTRA_NOT_ALLOWED"));
});

test("unknown unit is reported", () => {
  assert.ok(codes(list(1000, [...base1000(), { unit: "unit-dragon" }])).includes("UNKNOWN_UNIT"));
});

test("share code round-trips", () => {
  const l = list(2000, [
    { unit: "char-general", extras: ["mount-griffon"] },
    { unit: "unit-halberdiers", extras: ["unit-skirmishers"] },
    ...rep("unit-halberdiers", 3),
    ...rep("unit-crossbowmen", 4),
    { unit: "char-wizard" },
  ]);
  l.name = "Můj Reikland: 1. verze";
  const code = encodeArmy(l);
  assert.ok(code.startsWith("WMR2:empire:wmr-rules@2.1.0:wmr-armies@2.26:2000:20261207T074155Z:"));
  assert.ok(!code.slice(5).includes(" "));
  const back = decodeArmy(code);
  assert.equal(back.name, l.name);
  assert.equal(back.size, 2000);
  assert.equal(back.rules, "wmr-rules@2.1.0");
  assert.equal(back.armies, "wmr-armies@2.26");
  assert.equal(back.createdAt, "2026-12-07T07:41:55Z");
  assert.equal(encodeArmy(back), code);
  // pořadí se po sloučení stejných záznamů může změnit, obsah ne
  const sort = (e: ArmyEntry[]) => e.map((x) => [x.unit, ...(x.extras ?? [])].join("+")).sort();
  assert.deepEqual(sort(back.entries), sort(l.entries));
});

test("old WMR1 share codes still load, mapped to the split rules and armies packs", () => {
  const old = "WMR1:empire:wmr-official@2.26:1000:Star%C3%A1:char-general+mount-griffon,unit-halberdiers*2,unit-knights+item-battle-banner,@unit-birdmen-of-catrazza";
  const l = decodeArmy(old, { legacyCreatedAt: "2026-12-01T10:00:00Z" });
  assert.equal(l.rules, "wmr-rules@2.1.0");
  assert.equal(l.armies, "wmr-armies@2.26");
  assert.equal(l.createdAt, "2026-12-01T10:00:00Z");
  assert.equal(l.name, "Stará");
  assert.equal(l.entries.length, 4);
  assert.deepEqual(l.entries[3], { unit: "unit-knights", items: ["item-battle-banner"] });
  assert.deepEqual(l.regiments, ["unit-birdmen-of-catrazza"]);
  // re-encoded as WMR2
  assert.ok(encodeArmy(l).startsWith("WMR2:empire:wmr-rules@2.1.0:wmr-armies@2.26:1000:20261201T100000Z:Star%C3%A1:"));
  assert.equal(decodeArmy("WMR1:empire:wmr-experimental@2.26-exp.0:1000:x:char-general").armies, "wmr-armies-experimental@2.26-exp.0");
  assert.equal(decodeArmy("WMR1:empire:homebrew@1:1000:x:char-general").armies, "homebrew@1");
  // without a date the decode time is used
  assert.match(decodeArmy("WMR1:empire:wmr-official@2.26:1000:x:char-general").createdAt, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/);
  assert.throws(() => decodeArmy(old, { legacyCreatedAt: "yesterday" }), ShareCodeError);
});

test("share code: bad input is rejected", () => {
  assert.throws(() => decodeArmy("hello"), ShareCodeError);
  assert.throws(() => decodeArmy("WMR2:empire:wmr-rules@2.1.0:wmr-armies@2.26:1000:20261340T000000Z:x:char-general"), ShareCodeError); // month 13
  assert.throws(() => decodeArmy("WMR2:empire:wmr-rules@2.1.0:wmr-armies@2.26:1000:2026-12-07:x:char-general"), ShareCodeError);
  assert.throws(() => decodeArmy("WMR2:empire:wmr-rules:wmr-armies@2.26:1000:20261207T074155Z:x:char-general"), ShareCodeError);
  assert.throws(() => decodeArmy("WMR2:empire:wmr-armies@2.26:1000:20261207T074155Z:x:char-general"), ShareCodeError); // missing a pack
  assert.throws(() => encodeArmy({ ...list(1000, []), createdAt: "2026-12-07T07:41:55.123Z" }), ShareCodeError);
  assert.throws(() => decodeArmy("WMR1:empire:wmr-official@2.26:abc:x:knights"), ShareCodeError);
  assert.throws(() => decodeArmy("WMR1:empire:wmr-official@2.26:1000:x:knights*0"), ShareCodeError);
  assert.throws(() => decodeArmy("WMR1:empire:wmr-official@2.26:1000:x:Knights<script>"), ShareCodeError);
});

// ---------- Regiments of Renown ----------

const ctx = packContext(BUNDLED_RULES, BUNDLED_ARMIES); // Regiments of Renown + obecné předměty
const armyDef = (id: string) => findArmy(BUNDLED_ARMIES, id)!;
const withRegs = (l: ArmyList, ...ids: string[]): ArmyList => ({ ...l, regiments: ids });
const rcodes = (def: typeof empire, l: ArmyList) => validateArmy(def, l, ctx).map((i) => i.code);

// Empire: General 125 + 2 Halberdiers 90 + 2 Crossbowmen 110 = 325 points
const empireBase = (): ArmyEntry[] => [{ unit: "char-general" }, ...rep("unit-halberdiers", 2), ...rep("unit-crossbowmen", 2)];

test("Regiments: points of hired units are counted", () => {
  const l = withRegs(list(1000, empireBase()), "unit-alcatani-fellowship");
  assert.equal(armyPoints(empire, l, ctx), 325 + 60);
  const over = withRegs(list(400, empireBase()), "unit-alcatani-fellowship"); // 385 <= 400
  assert.deepEqual(rcodes(empire, over), []);
  const over2 = withRegs(list(350, empireBase()), "unit-alcatani-fellowship");
  assert.ok(rcodes(empire, over2).includes("OVER_POINTS"));
});

test("Regiments: at most one per full 1000 points, each only once", () => {
  assert.deepEqual(rcodes(empire, withRegs(list(1000, empireBase()), "unit-alcatani-fellowship")), []);
  assert.ok(rcodes(empire, withRegs(list(1000, empireBase()), "unit-alcatani-fellowship", "unit-vesperos-vendetta")).includes("REGIMENT_LIMIT"));
  // 2000 points allows two, 1500 still only one
  const big = [...empireBase(), ...rep("unit-halberdiers", 2), ...rep("unit-crossbowmen", 2)];
  assert.deepEqual(rcodes(empire, withRegs(list(2000, big), "unit-alcatani-fellowship", "unit-vesperos-vendetta")), []);
  assert.ok(rcodes(empire, withRegs(list(1500, empireBase()), "unit-alcatani-fellowship", "unit-vesperos-vendetta")).includes("REGIMENT_LIMIT"));
  assert.ok(rcodes(empire, withRegs(list(2000, big), "unit-alcatani-fellowship", "unit-alcatani-fellowship")).includes("REGIMENT_DUPLICATE"));
  assert.ok(rcodes(empire, withRegs(list(1000, empireBase()), "unit-does-not-exist")).includes("REGIMENT_UNKNOWN"));
});

test("Regiments: the Allies Table decides who may be hired", () => {
  // Empire cannot hire Ruglud's Armoured Orcs, Birdmen of Catrazza, Al Muktar's Desert Dogs or Oglah Khan's Wolfboyz
  for (const id of ["unit-rugluds-armoured-orcs", "unit-birdmen-of-catrazza", "unit-al-muktars-desert-dogs", "unit-oglah-khans-wolfboyz"]) {
    assert.ok(rcodes(empire, withRegs(list(1000, empireBase()), id)).includes("REGIMENT_NOT_ALLOWED"), id);
  }
  // Lizardmen cannot hire Pirazzo's Lost Legion
  const liz = armyDef("lizardmen");
  const l = { ...list(1000, []), armyId: "lizardmen", regiments: ["unit-pirazzos-lost-legion"] };
  assert.ok(validateArmy(liz, l, ctx).some((i) => i.code === "REGIMENT_NOT_ALLOWED"));
});

test("Regiments: pairs that cannot be hired together", () => {
  const big = [...empireBase(), ...rep("unit-halberdiers", 2), ...rep("unit-crossbowmen", 2)];
  assert.ok(rcodes(empire, withRegs(list(2000, big), "unit-the-cursed-company", "char-the-witch-hunters")).includes("REGIMENT_EXCLUDED"));
  assert.ok(rcodes(empire, withRegs(list(2000, big), "char-the-witch-hunters", "unit-the-cursed-company")).includes("REGIMENT_EXCLUDED")); // order does not matter
  assert.ok(rcodes(empire, withRegs(list(2000, big), "unit-pirazzos-lost-legion", "unit-tichi-huichis-raiders")).includes("REGIMENT_EXCLUDED"));
});

test("Regiments: Mengil's Manflyers cannot be hired next to the Dwarfs unit in a Dogs of War army", () => {
  const dow = armyDef("dogs-of-war");
  const dwarfsUnit = dow.units.find((u) => u.id === "unit-dwarfs")!;
  assert.ok(dwarfsUnit);
  const withDwarfs = { ...list(1000, [{ unit: "char-general" }, { unit: dwarfsUnit.id }]), armyId: "dogs-of-war", regiments: ["unit-mengils-manflyers"] };
  assert.ok(validateArmy(dow, withDwarfs, ctx).some((i) => i.code === "REGIMENT_EXCLUDED"));
  const without = { ...list(1000, [{ unit: "char-general" }]), armyId: "dogs-of-war", regiments: ["unit-mengils-manflyers"] };
  assert.ok(!validateArmy(dow, without, ctx).some((i) => i.code === "REGIMENT_EXCLUDED"));
});

test("Regiments: a hired infantry regiment takes the slot of the highest-point limited infantry", () => {
  // Empire: Flagellants (70, max 1) is the most expensive limited infantry unit
  const withFlag = list(1000, [...empireBase(), { unit: "unit-flagellants" }]);
  assert.deepEqual(rcodes(empire, withFlag), []);
  const issues = validateArmy(empire, withRegs(withFlag, "unit-alcatani-fellowship"), ctx);
  assert.deepEqual(issues.map((i) => [i.code, i.unitId]), [["ABOVE_MAX", "unit-flagellants"]]);
  // no Flagellants in the list: hiring still fits
  assert.deepEqual(rcodes(empire, withRegs(list(1000, empireBase()), "unit-alcatani-fellowship")), []);
});

test("Regiments: shooting infantry regiments take a limited shooting infantry slot (Handgunners in the Empire)", () => {
  const three = list(1000, [...empireBase(), ...rep("unit-handgunners", 3)]);
  assert.deepEqual(rcodes(empire, three), []);
  const issues = validateArmy(empire, withRegs(three, "unit-marksmen-of-miragliano"), ctx);
  assert.deepEqual(issues.map((i) => [i.code, i.unitId]), [["ABOVE_MAX", "unit-handgunners"]]);
});

test("Regiments: Dwarfs - Alcatani Fellowship leaves room for one Ranger instead of two (book example)", () => {
  const dwarfs = armyDef("dwarfs");
  const base: ArmyEntry[] = [{ unit: "char-general" }, ...rep("unit-warriors", 2)];
  const d = (entries: ArmyEntry[], ...regs: string[]): ArmyList => ({ ...list(1000, entries), armyId: "dwarfs", regiments: regs });
  assert.deepEqual(validateArmy(dwarfs, d([...base, ...rep("unit-rangers", 2)]), ctx), []);
  assert.deepEqual(validateArmy(dwarfs, d([...base, unitEntry("unit-rangers")], "unit-alcatani-fellowship"), ctx), []);
  const bad = validateArmy(dwarfs, d([...base, ...rep("unit-rangers", 2)], "unit-alcatani-fellowship"), ctx);
  assert.deepEqual(bad.map((i) => [i.code, i.unitId]), [["ABOVE_MAX", "unit-rangers"]]);
  // Voland's Venators counts as one Rangers unit in a Dwarf army (instead of a cavalry slot)
  const bad2 = validateArmy(dwarfs, d([...base, ...rep("unit-rangers", 2)], "unit-volands-venators"), ctx);
  assert.deepEqual(bad2.map((i) => [i.code, i.unitId]), [["ABOVE_MAX", "unit-rangers"]]);
});

function unitEntry(unit: string): ArmyEntry {
  return { unit };
}

test("Regiments: Marksmen of Miragliano restrict nothing in an army without limited shooting infantry", () => {
  const chaos = armyDef("chaos");
  const l: ArmyList = { ...list(1000, [{ unit: "char-general" }]), armyId: "chaos", regiments: ["unit-marksmen-of-miragliano"] };
  assert.ok(!validateArmy(chaos, l, ctx).some((i) => i.code === "ABOVE_MAX"));
});

test("Regiments: Asarnil takes a Hero slot and the slot of the Monstrous Mount that causes terror", () => {
  const withGriffon = list(1000, [{ unit: "char-general", extras: ["mount-griffon"] }, ...empireBase().slice(1)]);
  assert.deepEqual(rcodes(empire, withGriffon), []);
  const issues = validateArmy(empire, withRegs(withGriffon, "char-asarnil-the-dragonlord"), ctx);
  assert.ok(issues.some((i) => i.code === "ABOVE_MAX" && i.unitId === "mount-griffon"));
  // two Heroes (the Empire's maximum) leave no Hero slot for Asarnil
  const twoHeroes = list(1000, [...empireBase(), ...rep("char-hero", 2)]);
  assert.ok(rcodes(empire, withRegs(twoHeroes, "char-asarnil-the-dragonlord")).includes("REGIMENT_NO_SLOT"));
  const oneHero = list(1000, [...empireBase(), { unit: "char-hero" }]);
  assert.ok(!rcodes(empire, withRegs(oneHero, "char-asarnil-the-dragonlord")).includes("REGIMENT_NO_SLOT"));
});

test("Regiments: in a Tomb Kings army an infantry regiment also uses one monster slot", () => {
  const tk = armyDef("tomb-kings");
  const base: ArmyEntry[] = [{ unit: "char-tomb-king" }, ...rep("unit-skeletons", 2), ...rep("unit-skeleton-bowmen", 2)];
  const monsters = ["unit-carrion", "unit-bone-giant", "unit-sphinx"].map((unit) => ({ unit }));
  const t = (entries: ArmyEntry[], ...regs: string[]): ArmyList => ({ ...list(1000, entries), armyId: "tomb-kings", regiments: regs });
  assert.ok(!validateArmy(tk, t(base, "unit-alcatani-fellowship"), ctx).some((i) => i.code === "REGIMENT_NO_SLOT"));
  // all three monster types already fielded -> no monster slot left
  const full = validateArmy(tk, t([...base, ...monsters], "unit-alcatani-fellowship"), ctx);
  assert.ok(full.some((i) => i.code === "REGIMENT_NO_SLOT"));
  // two monster types fielded -> one is still free
  const two = validateArmy(tk, t([...base, ...monsters.slice(0, 2)], "unit-alcatani-fellowship"), ctx);
  assert.ok(!two.some((i) => i.code === "REGIMENT_NO_SLOT"));
});

test("Regiments: share code carries hired regiments", () => {
  const l = withRegs(list(2000, empireBase()), "unit-alcatani-fellowship", "char-the-witch-hunters");
  const code = encodeArmy(l);
  assert.ok(code.includes("@unit-alcatani-fellowship,@char-the-witch-hunters"));
  const back = decodeArmy(code);
  assert.deepEqual(back.regiments, ["unit-alcatani-fellowship", "char-the-witch-hunters"]);
  assert.equal(back.entries.length, l.entries.length);
  assert.equal(decodeArmy(encodeArmy(list(1000, empireBase()))).regiments, undefined);
  assert.throws(() => decodeArmy("WMR1:empire:wmr-official@2.26:1000:x:@Bad_Id"), ShareCodeError);
});

// ---------- model v2: combined limits, credits without a cap, add-ons with a second armour ----------

test("combined limit: Earthshaker Cannon + Death Rocket share one slot per 1000 points (Chaos Dwarfs)", () => {
  const cd = armyDef("chaos-dwarfs");
  const mk = (entries: ArmyEntry[], size = 1000): ArmyList => ({ ...list(size, entries), armyId: "chaos-dwarfs" });
  const both = validateArmy(cd, mk([{ unit: "char-general" }, { unit: "unit-earthshaker-cannon" }, { unit: "unit-death-rocket" }]));
  assert.ok(both.some((i) => i.code === "COMBINED_MAX"));
  const one = validateArmy(cd, mk([{ unit: "char-general" }, { unit: "unit-earthshaker-cannon" }]));
  assert.ok(!one.some((i) => i.code === "COMBINED_MAX"));
  const twoThousand = validateArmy(cd, mk([{ unit: "char-general" }, { unit: "unit-earthshaker-cannon" }, { unit: "unit-death-rocket" }], 2000));
  assert.ok(!twoThousand.some((i) => i.code === "COMBINED_MAX"));
});

test("replacement credit without a cap: all Handguns count toward the Crossbows minimum (Cathay)", () => {
  const cathay = armyDef("cathay");
  const crossbows = cathay.units.find((u) => u.id === "unit-crossbows")!;
  assert.equal(crossbows.min, 1);
  const l: ArmyList = { ...list(1000, [{ unit: "char-general" }, ...rep("unit-handguns", 3)]), armyId: "cathay" };
  assert.ok(!validateArmy(cathay, l).some((i) => i.code === "BELOW_MIN" && i.unitId === "unit-crossbows"));
});

test("Wardancers: an add-on with armour shown as -/5+ for Wood Elf Glade Guard and Eternal Guard only", () => {
  const we = armyDef("wood-elves");
  const mk = (entries: ArmyEntry[]): ArmyList => ({ ...list(1000, entries), armyId: "wood-elves" });
  const ok = validateArmy(we, mk([{ unit: "char-general" }, { unit: "unit-glade-guard", extras: ["unit-wardancers"] }]));
  assert.ok(!ok.some((i) => i.code === "EXTRA_NOT_ALLOWED"));
  const target = we.units.find((u) => u.kind === "troop" && !["unit-glade-guard", "unit-eternal-guard"].includes(u.id) && u.type === "infantry");
  if (target) {
    const bad = validateArmy(we, mk([{ unit: "char-general" }, { unit: target.id, extras: ["unit-wardancers"] }]));
    assert.ok(bad.some((i) => i.code === "EXTRA_NOT_ALLOWED"));
  }
});

test("army selection rules come from the armies pack", () => {
  const l = list(1000, base1000());
  assert.deepEqual(validateArmy(empire, l, ctx), []);
  // dva generálové by šli jen s jinými pravidly výběru
  assert.ok(validateArmy(empire, l, { ...ctx, selection: { tierPoints: 1000, generals: 2 } }).some((i) => i.code === "GENERAL_COUNT"));
  // s "tisícovkou" o 500 bodech platí v 1000b armádě dvojnásobná minima
  const half = validateArmy(empire, l, { ...ctx, selection: { tierPoints: 500, generals: 1 } });
  assert.ok(half.some((i) => i.code === "BELOW_MIN"));
});
