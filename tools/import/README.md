# Import z PDF

Jednorázové nástroje, jak vznikla data armád z oficiálního PDF „Warmaster Revolution Armies“ (verze 2.26). Do repozitáře se PDF nedává.

```
pdftotext -layout WMR_Armies2_26_PDF.pdf armies.txt
python3 tools/import/parse_tables.py armies.txt > tables.json          # tabulky Army Selector
python3 tools/import/build_armies.py tables.json rules_by_army.json packages/data/packs/official/armies
python3 tools/import/build_regiments.py tables.json tools/import/allies.json packages/data/packs/official/regiments.json
pnpm data:build
```

`rules_by_army.json` = text pravidel jednotlivých armád (jen k vytažení názvů pravidel); do repozitáře se nedává, protože jde o text knihy. Ruční znalosti (kdo smí nést mount, limity) jsou v `build_armies.py` (ATTACH, CONSTRAINTS, MINCREDITS); `allies.json` je tabulka spojenců z PDF.
Pozor: přegenerování přepíše ruční úpravy v souborech armád – po prvním přijatém importu upravujte raději přímo JSON.
