#!/usr/bin/env python3
"""Regiments of Renown -> packages/data/packs/official/regiments.json
Použití: python3 tools/import/build_regiments.py tables.json allies.json packages/data/packs/official/regiments.json
"""
import json, re, sys

ARMY_IDS = {"The Empire": "empire", "Tomb Kings": "tomb-kings", "Chaos": "chaos", "Orcs": "orcs", "High Elves": "high-elves",
            "Dwarfs": "dwarfs", "Skaven": "skaven", "Lizardmen": "lizardmen", "Bretonnia": "bretonnia", "Kislev": "kislev",
            "Dark Elves": "dark-elves", "Daemons": "daemons", "Vampire Counts": "vampire-counts", "Araby": "araby",
            "Dogs of War": "dogs-of-war", "Ogre Kingdoms": "ogre-kingdoms", "Albion": "albion", "Goblins": "goblins",
            "Witch Hunters": "witch-hunters", "Chaos Dwarfs": "chaos-dwarfs", "Wood Elves": "wood-elves",
            "Beastmen": "beastmen", "Norse": "norse", "Cathay": "cathay", "Nippon": "nippon"}

def norm(s): return s.replace("‘", "'").replace("’", "'")
def slug(s): return re.sub(r"[^a-z0-9]+", "-", norm(s).lower().replace("'", "")).strip("-")
def num(s):
    s = s.strip(); return None if s in ("", "-") else int(re.sub(r"[^\d]", "", s))

LIM_INF = "Counts as one unit of the army's highest-point-value limited infantry type; if the army has none, hiring restricts nothing."
SHOOT_INF = "Counts as one unit of the army's highest-point-value limited shooting infantry type; if the army has none, hiring restricts nothing."
TK = " In a Tomb Kings army it counts as one monster unit."
CAV = "Counts as one unit of the army's highest-point-value limited cavalry or chariot type."
COUNTS = {
    "Mengil's Manflyers": LIM_INF + TK, "Bearmen of Urslo": LIM_INF + TK, "Pirazzo's Lost Legion": LIM_INF + TK,
    "Alcatani Fellowship": LIM_INF + TK, "Marksmen of Miragliano": SHOOT_INF, "Ricco's Republican Guard": LIM_INF + TK,
    "Leopold's Leopard Company": LIM_INF + TK, "Braganza's Besiegers": LIM_INF + TK, "Lumpin Croop's Cocks": SHOOT_INF,
    "Vespero's Vendetta": "Hiring restricts no other units.", "Anakonda's Amazons": "Hiring restricts no other units.",
    "The Cursed Company": LIM_INF, "Ruglud's Armoured Orcs": LIM_INF + TK, "Long Drong's Slayer Pirates": LIM_INF + TK,
    "Golgfag's Mercenary Ogres": LIM_INF + TK,
    "Bronzino's Galloper Guns": "Counts as one unit of the army's highest-point-value artillery type.",
    "Voland's Venators": CAV + " Counts as one Rangers unit in a Dwarfs army and one Gutter Runners unit in a Skaven army.",
    "Birdmen of Catrazza": "Counts as one flying unit of three stands.",
    "Al Muktar's Desert Dogs": CAV + " Counts as one Rangers unit in a Dwarfs army and one Gutter Runners unit in a Skaven army.",
    "Oglah Khan's Wolfboyz": CAV + " Counts as one Gutter Runners unit in a Skaven army.",
    "Tichi-Huichi's Raiders": CAV + " Counts as one Rangers unit in a Dwarfs army.",
    "Asarnil The Dragonlord": "Counts as one Hero of any type and as one limited Monstrous Mount (the highest-point-value one) that causes terror.",
    "Gotrek and Felix": "Counts as one Hero of any type.", "The Witch Hunters": "Counts as one Hero of any type.",
}
# dvojice, které nelze najmout společně (symetricky), podle textu "Hiring Regiments of Renown"
PAIRS = [("Pirazzo's Lost Legion", "Tichi-Huichi's Raiders"), ("The Cursed Company", "The Witch Hunters"),
         ("Mengil's Manflyers", "Asarnil The Dragonlord"), ("Mengil's Manflyers", "Long Drong's Slayer Pirates"),
         ("Mengil's Manflyers", "Gotrek and Felix"), ("Ruglud's Armoured Orcs", "Long Drong's Slayer Pirates"),
         ("Ruglud's Armoured Orcs", "Gotrek and Felix"), ("Long Drong's Slayer Pirates", "Oglah Khan's Wolfboyz"),
         ("Long Drong's Slayer Pirates", "Asarnil The Dragonlord"), ("Oglah Khan's Wolfboyz", "Gotrek and Felix"),
         ("Asarnil The Dragonlord", "Gotrek and Felix")]
# zakázané jednotky "Dwarfs" v armádě Dogs of War
NO_DOW_DWARFS = ["Mengil's Manflyers", "Ruglud's Armoured Orcs", "Oglah Khan's Wolfboyz", "Asarnil The Dragonlord"]

RULES = [
    ("for-hire", "For hire", "An army may hire at most one Regiment of Renown per full 1000 points, only those allowed by the Allies Table. A hired unit counts toward the per-1000 limit of the unit type given in its hiring entry."),
    ("led-by-the-hero", "Led by the Hero", "Regiments cost 10 points more than the equivalent standard unit (already included in the listed cost) and one stand gets +1 Attack in total. Regiments and their heroes cannot carry magic items."),
    ("independent-and-exclusive", "Independent and Exclusive", "Hired units ignore the army's racial rules, good and bad, and cannot be targeted or helped by friendly spells. They order and brigade normally but roll Blunders separately from the rest of the army. Each regiment can be hired once per army; if both players hire the same one, a die roll for fun decides who has the 'authentic' unit."),
    ("pikemen", "Pikemen", "Based facing the short edge like cavalry, cannot enter dense terrain, get no charge bonus and give none to enemies charging their front, and can only be supported by other Pikemen."),
    ("dense-terrain", "Dense Terrain", "The unit suffers no Command penalty for dense terrain."),
    ("throwing-weapons", "Throwing weapons", "Short-range shooting (15 cm) with 360 degree vision for evading and shooting; the unit still needs line of sight from its front edge to charge."),
    ("undead", "Undead", "Never acts on initiative, ignores the -1 Command penalty for nearby enemies and the combat penalty for fighting terrifying troops, and cannot be confused."),
    ("repeating-crossbows", "Repeating crossbows", "Shoots twice at up to 15 cm and once up to 30 cm; against chargers each stand shoots once regardless of range."),
    ("pistols", "Pistols", "Short-range shooting (15 cm) with 360 degree vision; still needs line of sight from its front edge to charge."),
    ("ogres", "Ogres", "If an Ogre unit could charge an enemy human unit on initiative at the start of the Command phase, it must do so (not against Dwarfs, Elves and the like)."),
    ("light-cavalry", "Light Cavalry", "Short-range shooting (15 cm) with 360 degree vision; still needs line of sight from its front edge to charge."),
    ("birdmen", "Birdmen", "Fly and still shoot with crossbows, but can be pursued by any enemy type; based facing the long edge like infantry."),
    ("galloper-guns", "Galloper Guns", "Light artillery with cannon rules: move 20 cm, range 40 cm, and shooting at chargers with grapeshot as normal."),
    ("dragons", "Dragons", "Asarnil's dragon flies (move 100 cm), adds +3 Attacks (already in his profile), breathes fire when attached to a unit not in combat, and causes terror."),
]
RULE_OF = {1: "pikemen", 2: "dense-terrain", 3: "throwing-weapons", 4: "undead", 5: "repeating-crossbows", 6: "pistols",
           7: "ogres", 8: "light-cavalry", 9: "birdmen", 10: "galloper-guns", 11: "dragons"}

def main(tables_p, allies_p, out_p):
    tables = json.load(open(tables_p, encoding="utf8"))
    allies = json.load(open(allies_p, encoding="utf8"))
    rows = [dict(r, name=norm(r["name"])) for r in tables["Regiments of Renown"]["rows"]]
    # Leopold's Leopard Company se parseru ztratil (název slitý se sloupcem Type)
    if not any(r["name"].startswith("Leopold") for r in rows):
        rows.insert(3, {"name": "Leopold's Leopard Company", "type": "Infantry", "attacks": "3", "hits": "3", "armour": "6+",
                        "command": "-", "size": "3", "points": "60", "minmax": "-/1", "special": "*1"})
    allied = {}
    for army, units in allies.items():
        for u in units:
            allied.setdefault(norm(u), []).append(ARMY_IDS[army])
    ids = {r["name"]: slug(r["name"]) for r in rows}
    inc = {r["name"]: set() for r in rows}
    for a, b in PAIRS:
        inc[a].add(ids[b]); inc[b].add(ids[a])
    units = []
    for r in rows:
        n = r["name"]
        hero = r["type"] == "Hero"
        arm = r["armour"].strip()
        u = {"id": ids[n], "name": n, "kind": "character" if hero else "troop", "type": slug(r["type"]),
             "attacks": r["attacks"].replace(" + bounce", " + bounce"), "hits": num(r["hits"]),
             "armour": int(arm[0]) if re.fullmatch(r"[2-6]\+", arm) else None, "command": num(r["command"]),
             "unitSize": r["size"].strip(), "points": int(r["points"]), "min": None, "max": num(r["minmax"].split("/")[-1])}
        refs = [RULE_OF[int(x)] for x in re.findall(r"\d+", r["special"] or "")]
        if refs:
            u["rules"] = refs
        u["alliedWith"] = sorted(allied.get(n, []))
        u["incompatibleWith"] = sorted(inc[n])
        if n in NO_DOW_DWARFS:
            u["incompatibleArmyUnits"] = [{"army": "dogs-of-war", "unit": "dwarfs"}]
        u["countsAs"] = COUNTS[n]
        units.append(u)
    out = {"source": {"book": "Warmaster Revolution Armies", "version": "2.26", "page": 84}, "maxPerThousand": 1,
           "units": units, "rules": [{"id": i, "title": t, "summary": s} for i, t, s in RULES]}
    json.dump(out, open(out_p, "w", encoding="utf8"), indent=2, ensure_ascii=False)
    open(out_p, "a").write("\n")

if __name__ == "__main__":
    main(*sys.argv[1:4])
