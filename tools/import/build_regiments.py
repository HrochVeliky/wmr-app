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

INF_TK = [{"rule": "highestLimited", "category": "infantry"},
          {"rule": "anyOf", "category": "monster", "armies": ["tomb-kings"], "additional": True}]
SHOOT = [{"rule": "highestLimited", "category": "shootingInfantry"}]
CAV = [{"rule": "highestLimited", "category": "cavalryOrChariot"},
       {"rule": "unit", "unit": "unit-chariots", "armies": ["high-elves"]}]  # příklad v knize: Voland's ve High Elf armádě = Chariots
RANGERS = {"rule": "unit", "unit": "unit-rangers", "armies": ["dwarfs"]}
GUTTER = {"rule": "unit", "unit": "unit-gutter-runners", "armies": ["skaven"]}
HERO = [{"rule": "anyOf", "category": "hero"}]
T_INF = "Takes the place of the army's highest-point-value limited infantry unit; if there is none, hiring restricts nothing."
T_TK = " In a Tomb Kings army it also takes the place of any one monster type (player's choice)."
T_SHOOT = "Takes the place of the army's highest-point-value limited shooting infantry unit; if there is none, hiring restricts nothing."
T_CAV = "Takes the place of the army's highest-point-value limited cavalry or chariot unit."
COUNTS = {
    "Mengil's Manflyers": (INF_TK, T_INF + T_TK), "Bearmen of Urslo": (INF_TK, T_INF + T_TK),
    "Pirazzo's Lost Legion": (INF_TK, T_INF + T_TK), "Alcatani Fellowship": (INF_TK, T_INF + T_TK),
    "Marksmen of Miragliano": (SHOOT, T_SHOOT), "Ricco's Republican Guard": (INF_TK, T_INF + T_TK),
    "Leopold's Leopard Company": (INF_TK, T_INF + T_TK), "Braganza's Besiegers": (INF_TK, T_INF + T_TK),
    "Lumpin Croop's Cocks": (SHOOT, T_SHOOT), "Vespero's Vendetta": ([], "Hiring restricts no other units."),
    "Anakonda's Amazons": ([], "Hiring restricts no other units."),
    "The Cursed Company": (INF_TK[:1], T_INF), "Ruglud's Armoured Orcs": (INF_TK, T_INF + T_TK),
    "Long Drong's Slayer Pirates": (INF_TK, T_INF + T_TK), "Golgfag's Mercenary Ogres": (INF_TK, T_INF + T_TK),
    "Bronzino's Galloper Guns": ([{"rule": "highestLimited", "category": "artillery"}], "Takes the place of the army's highest-point-value artillery unit."),
    "Voland's Venators": (CAV + [RANGERS, GUTTER], T_CAV + " In a Dwarfs army it counts as a Rangers unit, in a Skaven army as a Gutter Runners unit."),
    "Birdmen of Catrazza": ([{"rule": "anyOf", "category": "flyingOfThree"}], "Takes the place of one limited flying unit of three stands in the army (player's choice); if there is none, hiring restricts nothing."),
    "Al Muktar's Desert Dogs": (CAV + [RANGERS, GUTTER], T_CAV + " In a Dwarfs army it counts as a Rangers unit, in a Skaven army as a Gutter Runners unit."),
    "Oglah Khan's Wolfboyz": (CAV + [GUTTER], T_CAV + " In a Skaven army it counts as a Gutter Runners unit."),
    "Tichi-Huichi's Raiders": (CAV + [RANGERS], T_CAV + " In a Dwarfs army it counts as a Rangers unit."),
    "Asarnil The Dragonlord": (HERO + [{"rule": "highestLimited", "category": "monstrousMountTerror"}], "Takes the place of one Hero of any type and of the army's highest-point-value limited Monstrous Mount that causes terror."),
    "Gotrek and Felix": (HERO, "Takes the place of one Hero of any type."),
    "The Witch Hunters": (HERO, "Takes the place of one Hero of any type."),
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

RULES = [  # (id, title, summary, number, page); číslo None = armádní pravidlo Regiments
    ("for-hire", "For hire", "An army may hire at most one Regiment of Renown per full 1000 points, chosen as the Allies Table allows. Each hired unit uses up a slot of the unit type named in its hiring entry.", None, 84),
    ("led-by-the-hero", "Led by the Hero", "Regiments (artillery and heroes included) cost 10 points more than the matching standard units; the extra points are already in the listed cost. One stand also gets +1 Attack in total (not per stand), which is not in the profile. Hired units and heroes cannot carry magic items.", None, 84),
    ("independent-and-exclusive", "Independent and Exclusive", "Regiments ignore the racial rules of the army they join, good and bad. They are ordered and brigaded without penalties, but a blunder is rolled separately for them when they are brigaded with ordinary troops. Friendly Wizards cannot target them and they gain nothing from friendly spells or effects, area effects included. Each regiment can appear only once per army; if both players hire the same one, a die roll for fun decides who has the authentic one.", None, 84),
    ("pikemen", "Pikemen", "Based facing the short edge like cavalry, cannot enter dense terrain (even partially) and are defended only when fighting to the front on higher ground or behind a low obstacle. Enemies get no charge bonus charging their front, and Pikemen get none themselves. They can support and be supported only by other Pikemen; otherwise they count as infantry.", 1, 85),
    ("dense-terrain", "Dense Terrain", "No Command penalty for dense terrain.", 2, 85),
    ("throwing-weapons", "Throwing weapons", "Shooting range is only 15 cm, with 360 degree vision for evading and shooting (also at chargers). The unit still needs front-edge line of sight to charge.", 3, 85),
    ("undead", "Undead", "Never acts on initiative and moves in the Command phase only when ordered. Ignores the -1 Command penalty for enemies within 20 cm and the -1 Combat penalty for fighting terrifying troops, and can never become confused.", 4, 85),
    ("repeating-crossbows", "Repeating crossbows", "Shoots once at up to 30 cm and twice at up to 15 cm (a three-stand unit has 6 Attacks within 15 cm, 3 beyond). Against chargers it shoots 1 Attack per stand regardless of range.", 5, 85),
    ("pistols", "Pistols", "Shooting range is only 15 cm, with 360 degree vision for evading and shooting (also at chargers). The unit still needs front-edge line of sight to charge.", 6, 85),
    ("ogres", "Ogres", "If an Ogre unit could use initiative to charge an enemy unit of humans at the start of the Command phase, it must do so automatically (not against Dwarfs, Elves and the like).", 7, 85),
    ("light-cavalry", "Light Cavalry", "Shooting range is only 15 cm, with 360 degree vision for evading and shooting (also at chargers). The unit still needs front-edge line of sight to charge.", 8, 85),
    ("birdmen", "Birdmen", "Birdmen fly and still shoot their crossbows, but can be pursued by any enemy type. They are based on the long edge like other infantry.", 9, 85),
    ("galloper-guns", "Galloper Guns", "Light artillery that moves 20 cm and uses the cannon shooting rules (bounce through, no saves, reduced cover) with a range of only 40 cm. They may shoot grapeshot at chargers as usual.", 10, 85),
    ("dragons", "Dragons", "Asarnil rides a Dragon: it flies (rider's move 100 cm) and its +3 Attacks are already in his profile. It breathes fire (20 cm, 3 Attacks) if he has joined a unit that is not in combat, and Asarnil causes terror.", 11, 85),
]
RULE_OF = {r[3]: r[0] for r in RULES if r[3]}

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
    ids = {r["name"]: ("char-" if r["type"] == "Hero" else "unit-") + slug(r["name"]) for r in rows}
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
            u["incompatibleArmyUnits"] = [{"army": "dogs-of-war", "unit": "unit-dwarfs"}]
        u["countsAs"], u["countsAsText"] = COUNTS[n]
        units.append(u)
    out = {"source": {"book": "Warmaster Revolution Armies", "version": "2.26", "page": 84}, "maxPerThousand": 1,
           "units": units, "rules": [dict({"id": i, "title": ti, "summary": s}, **({"number": n} if n else {}), page=pg) for i, ti, s, n, pg in RULES]}
    json.dump(out, open(out_p, "w", encoding="utf8"), indent=2, ensure_ascii=False)
    open(out_p, "a").write("\n")

if __name__ == "__main__":
    main(*sys.argv[1:4])
