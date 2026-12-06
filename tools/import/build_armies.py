#!/usr/bin/env python3
"""Převod tables.json (parse_tables.py) + ruční doplňky na packages/data/packs/official/armies/<id>.json.

Použití: python3 tools/import/build_armies.py tables.json rules_by_army.json packages/data/packs/official/armies
Ruční znalost (kdo co smí nést, omezení) je v OVERRIDES níže; vše nejisté je označeno v QUESTIONS.md.
"""
import json, re, sys, os

BOOK = "Warmaster Revolution Armies"
VERSION = "2.26"

# název v tabulce -> (id armády, název armády, stránka tabulky v PDF)
ARMIES = {
    "Tomb King": ("tomb-kings", "Tomb Kings"), "Chaos": ("chaos", "Chaos"), "Orc": ("orcs", "Orcs"),
    "High Elf": ("high-elves", "High Elves"), "Dwarf": ("dwarfs", "Dwarfs"), "Skaven": ("skaven", "Skaven"),
    "Lizardmen": ("lizardmen", "Lizardmen"), "Bretonnian": ("bretonnia", "Bretonnia"), "Kislev": ("kislev", "Kislev"),
    "Dark Elf": ("dark-elves", "Dark Elves"), "Daemon": ("daemons", "Daemons"),
    "Vampire Counts": ("vampire-counts", "Vampire Counts"), "Araby": ("araby", "Araby"),
    "Dogs of War": ("dogs-of-war", "Dogs of War"), "Ogre Kingdoms": ("ogre-kingdoms", "Ogre Kingdoms"),
    "Albion": ("albion", "Albion"), "Goblin": ("goblins", "Goblins"), "Witch Hunter": ("witch-hunters", "Witch Hunters"),
    "Chaos Dwarf": ("chaos-dwarfs", "Chaos Dwarfs"), "Wood Elf": ("wood-elves", "Wood Elves"),
    "Beastmen": ("beastmen", "Beastmen"), "Norse": ("norse", "Norse"), "Cathay": ("cathay", "Cathay"),
    "Nippon": ("nippon", "Nippon"),
}
PDF_PAGE = {"Tomb King": 11, "Chaos": 14, "Orc": 17, "High Elf": 20, "Dwarf": 23, "Skaven": 26, "Lizardmen": 29,
            "Bretonnian": 32, "Kislev": 35, "Dark Elf": 38, "Daemon": 41, "Vampire Counts": 44, "Araby": 47,
            "Dogs of War": 50, "Ogre Kingdoms": 54, "Albion": 57, "Goblin": 60, "Witch Hunter": 63,
            "Chaos Dwarf": 66, "Wood Elf": 69, "Beastmen": 72, "Norse": 75, "Cathay": 79, "Nippon": 82}

def slug(s):
    s = s.replace("‘", "'").replace("’", "'").lower()
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-")

def num(s):
    s = (s or "").strip()
    return None if s in ("", "-") else int(re.sub(r"[^\d]", "", s))

def norm(s):
    return s.replace("‘", "'").replace("’", "'")

# --- ruční doplňky: kdo smí nést mount/addon (klíč = název z tabulky), podle textu pravidel -------------
# hodnota = seznam názvů postav z tabulky; "*" = všechny postavy. Nejisté položky jsou v QUESTIONS.md.
ATTACH = {
    "Tomb King": {"Zombie Dragon": ["Tomb King", "Liche Priest"], "Liche Chariot": ["Tomb King", "Liche Priest"]},
    "Chaos": {"Chaos Dragon": "*", "Chariot": "*"},
    "Orc": {"Wyvern": "*", "Chariot": "*"},
    "High Elf": {"Giant Eagle": "*", "Dragon": "*", "Chariot": "*"},
    "Dwarf": {"Anvil": ["Runesmith"]},
    "Skaven": {"Rat Ogre Bodyguard": ["Grey Seer", "Hero", "Warlock"]},
    "Lizardmen": {"Stegadon": ["Slann Mage Palanquin"], "Carnosaur": ["Saurus Hero"]},
    "Bretonnian": {"Unicorn": ["Enchantress"], "Pegasus": ["General", "Hero", "Enchantress"],
                   "Hippogriff": ["General", "Hero"], "Grail Reliquae": ["@Peasants"]},
    "Kislev": {"Bear": "*", "Yozhin": ["Shaman"], "Tzarina": ["General"]},
    "Dark Elf": {"Manticore": "*", "Chariot": "*", "Cauldron of Blood": ["Sorceress"]},
    "Daemon": {"Daemonic Wings": "*", "Favour of the Gods": "*", "Chariot": "*"},
    "Vampire Counts": {"Winged Nightmare": "*", "Black Coach": ["Vampire Lord", "Vampire"]},
    "Araby": {"Flying Carpet": "*", "Elephant": "*", "Djinn": ["Wizard"]},
    "Dogs of War": {"Griffon": "*", "Pay Wagon": ["Paymaster"]},
    "Ogre Kingdoms": {"Bull Rhinox": "*"},
    "Albion": {"Giant Eagle": ["Druid"], "Chariot": "*"},
    "Goblin": {"Chariot": "*", "Wyvern": "*"},
    "Witch Hunter": {"War Altar": ["Warrior Priest"]},
    "Chaos Dwarf": {"Great Taurus": "*", "Lammasu": ["Sorcerer"], "Sorcerer Lord": ["General"]},
    "Wood Elf": {"Giant Stag": ["General", "Noble", "Spellweaver"], "Unicorn": ["Spellweaver"],
                 "Warhawk": ["General", "Noble", "Spellweaver"], "Forest Dragon": ["General", "Noble", "Spellweaver"]},
    "Beastmen": {"Tuskgor Chariot": ["Beastlord", "Wargor"]},
    "Norse": {"Were Kin": "*", "Horn of Resounding": ["Shaman"]},
    "Cathay": {"Chariot": "*", "Celestial Dragon": ["Sorcerer"], "Tiger": ["General", "Hero"], "Qilin": ["Sorcerer"]},
    "Nippon": {"Tatsu": ["Shogun", "Daimyo"], "Shrine": ["Shugenja"]},
}
# absoluteMax (celoarmádní limit) / requires / minCredits podle textu pravidel
CONSTRAINTS = {
    "Dwarf": [("absoluteMax", "Anvil", 1)],
    "Skaven": [("absoluteMax", "Screaming Bell", 1)],
    "Bretonnian": [("absoluteMax", "Grail Reliquae", 1)],
    "Dark Elf": [("absoluteMax", "Cauldron of Blood", 1), ("requires", "Cauldron of Blood", ["Witch Elves"])],
    "Witch Hunter": [("absoluteMax", "War Altar", 1), ("requires", "War Altar", ["Flagellants"])],
    "Wood Elf": [("absoluteMax", "Unicorn", 1)],
    "Cathay": [("absoluteMax", "Celestial Dragon", 1)],
    "Nippon": [("absoluteMax", "Shrine", 1)],
    "Norse": [("absoluteMax", "Horn of Resounding", 1)],
    "Kislev": [("absoluteMax", "Yozhin", 1)],
}
MINCREDITS = {
    "Dwarf": [("Handgunners", "Warriors", 1)],
    "Chaos Dwarf": [("Blunderbusses", "Chaos Dwarfs", 1)],
    "Kislev": [("Bowmen", "Axemen", 1)],
    "Cathay": [("Handguns", "Crossbows", 100)],
    "Goblin": [("Squig Herd", "Goblins", 2)],
}
# Jednotky, které se nenasazují samostatně, ale přidávají jako stojan k jiné jednotce.
TROOP_ADDONS = {
    ("Lizardmen", "Salamander"): {"units": ["skinks"]},
    ("Witch Hunter", "Warhounds"): {"types": ["infantry"], "excludeUnits": ["warhounds"]},
    ("Wood Elf", "Wardancers"): {"units": ["glade-guard", "eternal-guard"]},
}
SKIP = {("Albion", "Fenbeast"): "tabulka neuvádí cenu a jednotka se nasazuje jen kouzlem Druida"}
NOTES = {
    ("Wood Elf", "Wardancers"): "Table prints armour as '0 or 5+'; modelled as no armour. Added to a Glade Guard or Eternal Guard unit.",
}

def parse_rules(txt):
    out = {}
    for m in re.finditer(r"(?:^|\s)(\d{1,2})\.\s+([A-Z][A-Za-z’' ,\-/&]{2,48}?)\.\s", txt):
        out.setdefault(int(m.group(1)), m.group(2).strip())
    return out

def build(tables, rules_txt, outdir):
    os.makedirs(outdir, exist_ok=True)
    questions = []
    for key, (aid, aname) in ARMIES.items():
        rows = tables[key]["rows"]
        page = PDF_PAGE[key] - 1  # tištěné číslo = strana PDF - 1
        titles = parse_rules(rules_txt.get(key, ""))
        used = set()
        for r in rows:
            used |= {int(x) for x in re.findall(r"\d+", r["special"] or "")}
        rules = []
        for n in sorted(used):
            t = titles.get(n)
            if not t:
                questions.append(f"{aname}: pravidlo č. {n} se nepodařilo najít v textu – použit zástupný název.")
                t = f"Rule {n}"
            rules.append({"id": f"r{n}-{slug(t)}"[:48], "title": t,
                          "summary": f"See Warmaster Revolution Armies, p. {page + 1}, rule {n}."})
        rid = {int(r["id"].split("-")[0][1:]): r["id"] for r in rules}
        chars = {norm(r["name"]): slug(r["name"]) for r in rows if r["type"] in ("General", "Hero", "Wizard")}
        # id jednotek; kolize (Chariot jako jednotka i jako mount) řeší přípona -mount
        ids, taken = {}, set()
        for r in rows:
            base = slug(r["name"])
            if base in taken:
                base += "-mount"
            taken.add(base)
            ids[id(r)] = base
        by_name_ids = {}
        for r in rows:
            by_name_ids.setdefault(norm(r["name"]), []).append(ids[id(r)])
        units = []
        for r in rows:
            if (key, r["name"]) in SKIP:
                questions.append(f"{aname}: {norm(r['name'])} vynechán – {SKIP[(key, r['name'])]}")
                continue
            name = norm(r["name"])
            typ = r["type"]
            u = {"id": ids[id(r)], "name": name}
            if typ in ("General", "Hero", "Wizard"):
                u["kind"] = "character"; u["type"] = typ.lower()
            elif typ in ("Monstrous Mount", "Chariot Mount", "Special Mount"):
                u["kind"] = "mount"; u["type"] = slug(typ)
            elif typ == "Special Bonus":
                u["kind"] = "addon"; u["type"] = "special-bonus"
            else:
                u["kind"] = "troop"; u["type"] = slug(typ)
            if (key, r["name"]) in TROOP_ADDONS:
                u["kind"] = "addon"
            u["attacks"] = norm(r["attacks"]).replace(" + bounce", " + bounce")
            u["hits"] = num(r["hits"])
            arm = r["armour"].strip()
            u["armour"] = int(arm[0]) if re.fullmatch(r"[2-6]\+", arm) else None
            u["command"] = num(r["command"])
            u["unitSize"] = r["size"].strip()
            pts = r["points"].strip()
            u["points"] = 0 if pts == "-" else int(pts.lstrip("+"))
            mm = r["minmax"].strip()
            if "/" in mm:
                a, b = mm.split("/")
                u["min"], u["max"] = num(a), num(b)
            else:
                u["min"], u["max"] = (1, 1) if u["type"] == "general" else (None, num(mm))
            if u["kind"] in ("mount", "addon"):
                spec = ATTACH.get(key, {}).get(r["name"])
                if spec is None:
                    questions.append(f"{aname}: {name} – chybí pravidlo, kdo ho smí nést.")
                    spec = "*"
                if spec == "*":
                    spec = list(chars.keys())
                units_ref, types_ref = [], []
                for s in spec:
                    if s.startswith("@"):
                        units_ref += [x for n in by_name_ids[s[1:]] for x in [n]]
                    else:
                        units_ref.append(chars[s])
                u["attach"] = {"units": units_ref}
            if (key, r["name"]) in TROOP_ADDONS:
                u["attach"] = TROOP_ADDONS[(key, r["name"])]
                u["unitSize"] = "+1"
            refs = [rid[int(x)] for x in re.findall(r"\d+", r["special"] or "") if int(x) in rid]
            if refs:
                u["rules"] = refs
            if (key, r["name"]) in NOTES:
                u["notes"] = NOTES[(key, r["name"])]
            if pts == "-":
                pass
            units.append(u)
        cons = []
        for c in CONSTRAINTS.get(key, []):
            if c[0] == "absoluteMax":
                cons.append({"kind": "absoluteMax", "unit": slug(c[1]), "max": c[2]})
            else:
                cons.append({"kind": "requires", "unit": slug(c[1]), "anyOf": [slug(x) for x in c[2]]})
        army = {"id": aid, "name": aname, "source": {"book": BOOK, "version": VERSION, "page": page},
                "units": units, "rules": rules}
        if cons:
            army["constraints"] = cons
        if key in MINCREDITS:
            army["minCredits"] = [{"unit": slug(a), "countsTowardMinOf": slug(b), "perThousand": n}
                                  for a, b, n in MINCREDITS[key]]
        with open(os.path.join(outdir, aid + ".json"), "w", encoding="utf8") as f:
            json.dump(army, f, indent=2, ensure_ascii=False); f.write("\n")
    return questions

if __name__ == "__main__":
    tables = json.load(open(sys.argv[1], encoding="utf8"))
    rules = json.load(open(sys.argv[2], encoding="utf8"))
    rules = {("Regiments of Renown" if k == "RoR" else k): v for k, v in rules.items()}
    for q in build(tables, rules, sys.argv[3]):
        print("QUESTION:", q)
