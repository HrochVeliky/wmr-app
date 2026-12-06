#!/usr/bin/env python3
"""Vytáhne tabulky 'Army Selector' z textu Armies PDF (pdftotext -layout) do JSON.

Použití:  pdftotext -layout WMR_Armies2_26_PDF.pdf armies.txt
          python3 tools/import/parse_tables.py armies.txt > /tmp/tables.json

Výstup je surový (stat řádky tak, jak jsou v knize); další zpracování a kontrola je ruční.
Řádky, které se nepodařilo rozebrat, jsou ve výstupu pod klíčem "unparsed".
"""
import json
import re
import sys

TYPES = [
    "Monstrous Mount", "Chariot Mount", "Special Mount", "Special Bonus", "Infantry", "Cavalry", "Monster", "Artillery",
    "Machine", "Chariot", "General", "Hero", "Wizard", "Mount", "Character", "Special",
]
TYPE_RE = re.compile(r"\b(" + "|".join(TYPES) + r")\b")
HEADER_RE = re.compile(r"^\s*(.+?)\s+Army Selector")


def clean(line: str) -> str:
    return re.sub(r"[ \t]+", " ", line.strip())


def parse_row(line: str):
    s = clean(line)
    # Jméno může obsahovat slovo typu ("Daemon Cavalry Cavalry 4 …", "Saurus Hero Hero +2 …"):
    # bereme poslední shodu typu, po které zbytek vypadá jako sloupec Attacks.
    ATK_START = re.compile(r"^((Cavalry|Hero|Bonus|Mount|Chariot Mount)\s+)?[+\d-]|^((Cavalry|Hero|Bonus|Mount)\s+)?D6")
    cands = [x for x in TYPE_RE.finditer(s) if x.start() > 0 and ATK_START.match(s[x.end():].strip())]
    if not cands:
        return None
    m = cands[-1]
    name = s[: m.start()].strip()
    rest = s[m.end():].strip()
    toks = rest.split(" ")

    # zprava: special (- nebo *n[,*m]), min/max, points, unit size, command, armour, hits
    def pop():
        return toks.pop() if toks else None

    special_parts = []
    while toks and (toks[-1] == "-" or re.fullmatch(r"\*\d+(,\*?\d+)*,?", toks[-1])):
        # '-' jako special je jen úplně vpravo; '*n' může být víc
        t = toks[-1]
        if t == "-" and special_parts:
            break
        special_parts.insert(0, pop())
        if special_parts == ["-"]:
            break
    special = " ".join(special_parts) if special_parts else ""
    minmax = pop()
    points = pop()
    size = pop()
    command = pop()
    # armour: "0 or 6+" | "3+" | "0" | "-"
    armour = pop()
    if armour is not None and len(toks) >= 2 and toks[-1] == "or":
        pop()
        armour = f"{pop()} or {armour}"
    hits = pop()
    attacks = " ".join(toks)
    if None in (minmax, points, size, command, armour, hits) or not attacks:
        return None
    if not re.fullmatch(r"(\d+|-)(/(\d+|-))?", minmax):
        return None
    if not re.fullmatch(r"(\+?\d+|-)", points):
        return None
    return {
        "name": name, "type": m.group(1), "attacks": attacks, "hits": hits, "armour": armour,
        "command": command, "size": size, "points": points, "minmax": minmax, "special": special,
    }


def main(path: str):
    lines = open(path, encoding="utf8").read().split("\n")
    out = {}
    i = 0
    while i < len(lines):
        m = HEADER_RE.match(lines[i])
        if not m:
            i += 1
            continue
        army = m.group(1).strip()
        rows, unparsed = [], []
        i += 1
        while i < len(lines) and not clean(lines[i]).startswith("Special Rules"):
            s = clean(lines[i])
            i += 1
            if not s or TYPE_RE.search(s) is None:
                continue
            row = parse_row(s)
            if row:
                rows.append(row)
            else:
                unparsed.append(s)
        out[army] = {"rows": rows, "unparsed": unparsed}
    json.dump(out, sys.stdout, ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main(sys.argv[1])
