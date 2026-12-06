#!/usr/bin/env python3
"""Jednorázová migrace dat armád na model v2 (viz docs/import-questions.md):
- id jednotek s prefixem unit- / char- / mount-
- pravidla s číslem, tištěnou stránkou a vlastními shrnutími (tools/import/rules/*.json)
- kdo smí nést mount/addon a limity z textu pravidel, armourAlt, terror, cena 0 u Fenbeastu

Použití: python3 tools/import/migrate_v2.py <repo> <tables.json> <rule_pages.json> <sel_pages.json>
Pozor: přepisuje packages/data/packs/official/armies/*.json (spouštět na datech z commitu f52609f).
"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from build_armies import ARMIES, slug  # noqa

repo, tables_p, rule_pages_p, sel_p = sys.argv[1:5]
tables = json.load(open(tables_p, encoding="utf8"))
rule_pages = json.load(open(rule_pages_p, encoding="utf8"))
sel = json.load(open(sel_p, encoding="utf8"))
armies_dir = os.path.join(repo, "packages/data/packs/official/armies")
rules_dir = os.path.join(repo, "tools/import/rules")
ARMIES2 = dict(ARMIES); ARMIES2["Empire"] = ("empire", "Empire")
OLD_EMPIRE_RULES = {"handgunners": 1, "flagellants": 2, "skirmishers": 3, "pistoliers": 4, "helblaster": 5, "steam-tank": 6, "griffon": 7, "war-altar": 8}
ARMOUR_ALT = {"skirmishers": 6, "warhounds": 6, "wardancers": 5}
pages_raw = json.load(open(os.path.join(os.path.dirname(rule_pages_p), "pages_raw.json")))
problems = []

def rule_page(key, n, title):
    start = sel[key]
    order = sorted(sel.values()); i = order.index(start)
    end = order[i + 1] if i + 1 < len(order) else start + 3
    for pg in range(start, end):
        t = pages_raw[pg - 1]
        if re.search(r"(?m)^\s*%d\.\s*[A-Z]" % n, t) or (title and re.search(r"(?<![\d.])%d\.\s*%s" % (n, re.escape(title.split(",")[0].split("/")[0])), t)):
            return pg - 1
    problems.append(f"{key}: page of rule {n} not found, using the Army Selector page")
    return start - 1

for key, (aid, aname) in ARMIES2.items():
    path = os.path.join(armies_dir, aid + ".json")
    army = json.load(open(path, encoding="utf8"))
    patch = json.load(open(os.path.join(rules_dir, aid + ".json"), encoding="utf8"))
    units = army["units"]
    chars = [u for u in units if u["kind"] == "character"]

    # --- Fenbeast a extra jednotky z pravidel
    if aid == "albion":
        units.append({"id": "fenbeast", "name": "Fenbeast", "kind": "troop", "type": "monster", "attacks": "6", "hits": 4, "armour": 5,
                      "command": None, "unitSize": "1", "points": 0, "min": None, "max": 1, "rules": ["r6"],
                      "notes": "Cannot be fielded in the standard way: it appears only through the Druid's Summon Fenbeast spell, so it costs no points."})
    for x in patch.get("extraUnits", []):
        u = {"id": slug(x["name"]), "name": x["name"], "kind": x["kind"], "type": x["type"], "attacks": x["attacks"], "hits": None,
             "armour": None, "command": None, "unitSize": x["unitSize"], "points": x["points"], "min": x["min"], "max": x["max"],
             "rules": [f"r{n}" for n in x.get("rules", [])]}
        if "notes" in x: u["notes"] = x["notes"]
        u["_attach_names"] = x["attach"]
        units.append(u)

    # --- čísla pravidel u jednotek (staré id -> číslo)
    for u in units:
        nums = []
        for r in u.get("rules", []):
            if re.fullmatch(r"r\d+", r): nums.append(int(r[1:]))
            elif aid == "empire": nums.append(OLD_EMPIRE_RULES[r])
            else: nums.append(int(re.match(r"r(\d+)-", r).group(1)))
        u["_rule_nums"] = nums
        u.pop("rules", None)

    by_name = {}
    for u in units: by_name.setdefault(u["name"], []).append(u)
    def one(name, kinds=None):
        c = [u for u in by_name[name] if kinds is None or u["kind"] in kinds]
        if len(c) != 1:
            problems.append(f"{aid}: name {name!r} matches {len(c)} units"); print("PROBLEM", aid, name, kinds, [x["name"] for x in units]); raise SystemExit(1)
        return c[0]

    # --- attach: z textu pravidel (Empire: zachovat původní, jen přejmenovat)
    new_attach = {}
    for u in units:
        if u["kind"] in ("mount", "addon") and "_attach_names" not in u:
            spec = patch.get("attach", {}).get(u["name"])
            if aid == "empire" or spec is None:
                if spec is None and aid != "empire": problems.append(f"{aid}: no attach rule for {u['name']}")
                continue
            if spec == "*": spec = [c["name"] for c in chars]
            if isinstance(spec, dict):
                new_attach[id(u)] = {"types": spec["types"], "_excl": spec.get("excludeUnits", [])}
            else:
                new_attach[id(u)] = {"_names": spec}
        elif "_attach_names" in u:
            new_attach[id(u)] = {"_names": u.pop("_attach_names")}

    # --- nová id
    def target_is_character(u):
        a = new_attach.get(id(u))
        if a is None:
            return bool(u.get("attach", {}).get("units")) and all(t in {c["id"] for c in chars} for t in u["attach"]["units"])
        return "_names" in a and all(any(c["name"] == n for c in chars) for n in a["_names"] if not n.startswith("@"))  and not any(n.startswith("@") or not any(c["name"] == n for c in chars) for n in a["_names"])
    idmap = {}
    for u in units:
        if u["kind"] == "troop": p = "unit-"
        elif u["kind"] == "character": p = "char-"
        elif u["kind"] == "mount": p = "mount-"
        else: p = "mount-" if target_is_character(u) else "unit-"
        idmap[id(u)] = p + slug(u["name"])
    old2new = {}
    for u in units:
        if u["id"] in old2new and u["kind"] != "troop": continue
        old2new.setdefault(u["id"], idmap[id(u)])  # jen pro Empire (staré odkazy)
    if len(set(idmap.values())) != len(units): problems.append(f"{aid}: id collision")

    # --- sestavit rules
    pages = {}
    rules = []
    sel_page = sel[key] - 1
    for ar in patch.get("armyRules", []):
        rules.append({"id": slug(ar["title"]), "title": ar["title"], "summary": ar["summary"], "page": sel_page})
    for n in sorted(patch["rules"], key=int):
        r = patch["rules"][n]
        row = {"id": f"r{n}", "number": int(n)}
        if r.get("title"): row["title"] = r["title"]
        row["summary"] = r["summary"]; row["page"] = rule_page(key, int(n), r.get("title"))
        rules.append(row)
    rule_ids = {r["number"] for r in rules if "number" in r}

    # --- přepsat jednotky
    out_units = []
    for u in units:
        nu = {"id": idmap[id(u)], "name": u["name"], "kind": u["kind"], "type": u["type"], "attacks": u["attacks"], "hits": u["hits"],
              "armour": u["armour"], "command": u["command"], "unitSize": u["unitSize"], "points": u["points"], "min": u["min"], "max": u["max"]}
        if slug(u["name"]) in ARMOUR_ALT and u["kind"] == "addon":
            nu["armour"] = None; nu["armourAlt"] = ARMOUR_ALT[slug(u["name"])]
        if u["name"] in patch.get("terror", []) and u["kind"] in ("mount", "addon"): nu["terror"] = True
        a = new_attach.get(id(u))
        if a is not None:
            at = {}
            if "_names" in a:
                ids_ = []
                for n in a["_names"]:
                    if n.startswith("@"): ids_.append(idmap[id(one(n[1:], ("troop",)))])
                    else: ids_.append(idmap[id(one(n, ("character", "troop")))])
                at["units"] = ids_
            else:
                at["types"] = a["types"]
                if a["_excl"]: at["excludeUnits"] = [idmap[id(one(n, ("addon", "troop")))] for n in a["_excl"]]
            nu["attach"] = at
        elif "attach" in u:
            at = dict(u["attach"])
            if "units" in at: at["units"] = [old2new[x] for x in at["units"]]
            if "excludeUnits" in at: at["excludeUnits"] = [old2new[x] for x in at["excludeUnits"]]
            nu["attach"] = at
        nums = u["_rule_nums"]
        for n in nums:
            if n not in rule_ids: problems.append(f"{aid}: {u['name']} references missing rule {n}")
        if nums: nu["rules"] = [f"r{n}" for n in nums]
        if u.get("notes"): nu["notes"] = u["notes"]
        if nu["name"] == "Skirmishers" or nu["name"] == "Wardancers" or nu["name"] == "Warhounds":
            nu["notes"] = "Armour is the same as the unit this stand is added to (printed as 'none or X+' in the book)."
        out_units.append(nu)

    army["units"] = out_units
    army["rules"] = rules
    army["source"]["page"] = sel_page
    # --- constraints / minCredits
    if aid != "empire":
        cons = []
        for c in patch.get("constraints", []):
            if c[0] == "absoluteMax": cons.append({"kind": "absoluteMax", "unit": idmap[id(one(c[1]))], "max": c[2]})
            elif c[0] == "requires": cons.append({"kind": "requires", "unit": idmap[id(one(c[1]))], "anyOf": [idmap[id(one(x))] for x in c[2]]})
            elif c[0] == "combinedMax": cons.append({"kind": "combinedMax", "units": [idmap[id(one(x))] for x in c[1]], "perThousand": c[2]})
        if cons: army["constraints"] = cons
        else: army.pop("constraints", None)
        mc = [{"unit": idmap[id(one(a))], "countsTowardMinOf": idmap[id(one(b))], "perThousand": n} for a, b, n in patch.get("minCredits", [])]
        if mc: army["minCredits"] = mc
        else: army.pop("minCredits", None)
    else:
        for c in army.get("constraints", []):
            if "unit" in c: c["unit"] = old2new[c["unit"]]
            if "anyOf" in c: c["anyOf"] = [old2new[x] for x in c["anyOf"]]
        for m in army.get("minCredits", []):
            m["unit"] = old2new[m["unit"]]; m["countsTowardMinOf"] = old2new[m["countsTowardMinOf"]]
    json.dump(army, open(path, "w", encoding="utf8"), indent=2, ensure_ascii=False)
    open(path, "a").write("\n")

for p in problems: print("PROBLEM:", p)
print("done", len(ARMIES2), "armies,", len(problems), "problems")
