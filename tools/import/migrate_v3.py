#!/usr/bin/env python3
"""Jednorázová migrace dat na model v3 (předměty).

- vylepšení postav (kind "addon" s id mount-…: Oathstone, Anvil, Tzarina, Sorcerer Lord, Shrine, Daemonic Wings,
  Favour of the Gods, Wizard Powers) se přesunou z `units` do `items` s prefixem item-,
- jednotky, které nesmí nést magické předměty (`noItems`), role navíc (`itemRoles`) a létající jednotky (`flying`)
  se označí podle speciálních pravidel knihy.

Použití: python3 tools/import/migrate_v3.py packages/data/packs/official/armies
"""
import glob
import json
import sys

NO_ITEMS = {
    "daemons": ["unit-daemon-swarm"],
    "nippon": ["unit-oni", "unit-komainu", "unit-tengu"],
    "norse": ["unit-ulfwerener"],
    "ogre-kingdoms": ["unit-gnoblars"],
    "skaven": ["unit-rat-swarms"],
    "vampire-counts": ["unit-ethereal-host", "unit-dire-wolves"],
    "wood-elves": ["char-treeman-ancient", "char-branchwraith"],
}
# postavy, které smějí nést předměty i pro jinou roli (speciální pravidlo armády)
ITEM_ROLES = {
    "lizardmen": {"char-slann-mage-palanquin": ["wizard"]},
    "skaven": {"char-grey-seer": ["wizard"]},
    "vampire-counts": {"char-vampire-lord": ["wizard"]},
    # role "antimagic": Dwarf Runesmith a Nippon Shugenja (anti-magic) smějí nést předměty pro Wizardy nebo Runesmithy
    "dwarfs": {"char-runesmith": ["antimagic"]},
    "nippon": {"char-shugenja": ["antimagic"]},
}
# vylepšení, po jejichž koupi postava získá roli (smí nést předměty pro Wizardy)
GRANTS = {"item-tzarina": ["wizard"], "item-sorcerer-lord": ["wizard"], "item-wizard-powers": ["wizard"]}
FLYING = {
    "albion": ["unit-giant-eagles"],
    "araby": ["unit-magic-carpets"],
    "bretonnia": ["unit-pegasus-knights"],
    "chaos": ["unit-harpies"],
    "daemons": ["unit-daemon-flyers", "unit-greater-daemon"],
    "dark-elves": ["unit-harpies"],
    "dogs-of-war": ["unit-birdmen"],
    "dwarfs": ["unit-gyrocopter"],
    "high-elves": ["unit-giant-eagles", "unit-dragon-rider"],
    "lizardmen": ["unit-terradons"],
    "nippon": ["unit-tengu"],
    "norse": ["unit-valkyries"],
    "tomb-kings": ["unit-carrion"],
    "vampire-counts": ["unit-fell-bats"],
    "wood-elves": ["unit-warhawk-riders"],
}
# Oathstone: "One Hero in the army may be upgraded" → nejvýš jeden na celou armádu
ABSOLUTE_ONE = {"dwarfs": ["item-oathstone"]}


def main(folder: str) -> None:
    for path in sorted(glob.glob(f"{folder}/*.json")):
        army = json.load(open(path, encoding="utf8"))
        aid = army["id"]
        rename: dict[str, str] = {}
        items = army.get("items", [])
        keep = []
        for u in army["units"]:
            if u["kind"] == "addon" and u["id"].startswith("mount-"):
                new_id = "item-" + u["id"][len("mount-"):]
                rename[u["id"]] = new_id
                it = {"id": new_id, "name": u["name"], "kind": "upgrade", "points": u["points"]}
                host = {"units": u["attach"]["units"]}
                if u["attach"].get("excludeUnits"):
                    host["excludeUnits"] = u["attach"]["excludeUnits"]
                it["host"] = [host]
                if u.get("max") is not None:
                    it["max"] = u["max"]
                if u.get("min") is not None:
                    it["min"] = u["min"]
                if u.get("attacks") not in (None, "", "-"):
                    it["attacks"] = u["attacks"]
                if new_id in GRANTS:
                    it["grantsRoles"] = GRANTS[new_id]
                if u.get("rules"):
                    it["rules"] = u["rules"]
                items.append(it)
            else:
                keep.append(u)
        army["units"] = keep
        for u in army["units"]:
            if u["id"] in NO_ITEMS.get(aid, []):
                u["noItems"] = True
            if u["id"] in FLYING.get(aid, []):
                u["flying"] = True
            roles = ITEM_ROLES.get(aid, {}).get(u["id"])
            if roles:
                u["itemRoles"] = roles
        # odkazy v omezeních
        for c in army.get("constraints", []):
            if "unit" in c:
                c["unit"] = rename.get(c["unit"], c["unit"])
            if "anyOf" in c:
                c["anyOf"] = [rename.get(x, x) for x in c["anyOf"]]
            if "units" in c:
                c["units"] = [rename.get(x, x) for x in c["units"]]
        for one in ABSOLUTE_ONE.get(aid, []):
            if not any(c.get("kind") == "absoluteMax" and c.get("unit") == one for c in army.get("constraints", [])):
                army.setdefault("constraints", []).append({"kind": "absoluteMax", "unit": one, "max": 1})
        if items:
            army["items"] = items
            # items hned za rules (čitelnější pořadí v souboru)
            ordered = {}
            for k, v in army.items():
                if k == "items":
                    continue
                ordered[k] = v
                if k == "rules":
                    ordered["items"] = items
            army = ordered
        with open(path, "w", encoding="utf8") as f:
            json.dump(army, f, indent=2, ensure_ascii=False)
            f.write("\n")
        if rename:
            print(aid, "->", ", ".join(f"{a} → {b}" for a, b in rename.items()))


if __name__ == "__main__":
    main(sys.argv[1])
