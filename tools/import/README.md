# Import z PDF

Jednorázové nástroje, jak vznikla data armád z oficiálního PDF „Warmaster Revolution Armies“ (verze 2.26). Do repozitáře se PDF nedává.

```
pdftotext -layout WMR_Armies2_26_PDF.pdf armies.txt
python3 tools/import/parse_tables.py armies.txt > tables.json          # tabulky Army Selector
python3 tools/import/build_armies.py tables.json rules_by_army.json packages/data/packs/official/armies   # 1. průchod (staré modelové id)
python3 tools/import/migrate_v2.py . tables.json rule_pages.json sel_pages.json                              # model v2: prefixy id, pravidla, limity
python3 tools/import/migrate_v3.py packages/data/packs/official/armies                                   # model v3: item-, noItems, flying, itemRoles
python3 tools/import/build_regiments.py tables.json tools/import/allies.json packages/data/packs/official/regiments.json
pnpm data:build
```

- `rules/<armáda>.json` = ruční znalosti z textu knihy pro každou armádu: shrnutí pravidel **vlastními slovy**, kdo smí nést který mount/addon, limity, náhrady, hrůza (`terror`). Text knihy se do repozitáře nedává, jen naše shrnutí.
- `packages/data/packs/official/items.json` = obecné magické předměty (základní kniha pravidel v2.1.0, tištěné str. 77–78), psané ručně se shrnutími vlastními slovy; armádně specifické předměty jsou v souborech armád (`items`).
- `allies.json` = Allies Table z tištěné strany 86 (ověřeno opticky: 600 buněk, 441× „+“, 159× „/“).
- `rules_by_army.json`, `rule_pages.json`, `sel_pages.json` a `pages_raw.json` jsou pracovní soubory (text knihy) a do repozitáře se nedávají; vzniknou z PDF skriptem `parse_tables.py` / `pdftotext`.
- Čísla stran jsou vždy tištěná (strana PDF − 1).

Pozor: `build_armies.py` + `migrate_v2.py` přepíšou ruční úpravy v souborech armád. Po přijetí importu upravujte přímo JSON v `packages/data/packs/official/` (a případně `rules/`).
