# Import všech armád – otevřené otázky

Verze dat 2.26. Importováno: 24 nových armád (Empire už byl) + Regiments of Renown (24 jednotek). Tabulky Army Selector jsou čtené strojově z PDF (`tools/import/`), proto je dobré je při revizi namátkově porovnat s knihou.

## A. Potřebuji rozhodnutí

1. **Shrnutí speciálních pravidel.** Empire a Regiments of Renown mají vlastními slovy napsaná shrnutí. U ostatních 24 armád (~190 pravidel) je zatím jen odkaz „See Warmaster Revolution Armies, p. N, rule K.“ Chceš, abych shrnutí dopsal (vlastními slovy, delší práce), nebo stačí názvy a odkazy na stránku?
2. **Albion – Fenbeast** není v datech: tabulka neuvádí cenu a jednotka se nasazuje jen kouzlem Druida. Má se modelovat jako jednotka s cenou 0 (a povolit nulovou cenu ve validaci), nebo jako součást kouzla?
3. **Wood Elves – Wardancers** mají v knize zbroj „0 or 5+“. Model umí jen jedno číslo, dal jsem „bez zbroje“ a poznámku. Chceš rozšířit model (např. `armour` jako seznam), nebo je to jen kosmetika?
4. **Regiments of Renown – vynucování pravidel.** Data jsou hotová (kdo smí najmout co, vzájemné zákazy, „counts as“ jako text), ale kontrola v appce zatím neexistuje (max. 1 na 1000 bodů, každý jen jednou, zákazy, započítání do limitů typu „nejdražší omezená pěchota“). Chceš to v dalším kroku, a mají se „counts as“ zapsat strukturovaně?
5. **Vzájemné zákazy RoR** jsem odvodil z textu „Hiring Regiments of Renown“ a udělal je symetrické. Zákaz „Dwarfs v armádě Dogs of War“ platí podle textu pro Manflyers, Ruglud's Orcs, Wolfboyz a Asarnila – prosím potvrdit, že tak je myšlen i pro Gotreka a Felixe (v textu nestojí).
6. **ID a názvy.** Armády: `tomb-kings`, `bretonnia` (podle tabulky spojenců), `witch-hunters`… Kolize id (např. „Chariot“ jako jednotka i jako mount) řeším příponou `-mount` (`chariot-mount`). Sedí ti to jako konvence? (Id jsou součástí sdílených kódů, později se špatně mění.)

## B. Ověřit podle knihy (odhady)

7. **Kdo smí nést který mount / addon.** U těchto jsem pravidlo nenašel nebo je nejasné, dal jsem „všechny postavy“ nebo odhad:
   - Orcs: Wyvern, Chariot – všech pět postav (včetně Goblin Hero/Shaman)
   - Dark Elves: Chariot (v tabulce bez odkazu na pravidlo); Cathay: Chariot (stejně)
   - Araby: Flying Carpet, Elephant (všechny postavy), Djinn (jen Wizard)
   - Dogs of War: Griffon (všechny postavy)
   - Wood Elves: Warhawk (General, Noble, Spellweaver)
   - Daemons: Daemonic Wings, Favour of the Gods, Chariot (všechny postavy)
   - Chaos Dwarfs: Great Taurus (všechny postavy), Sorcerer Lord (jen General)
   - Kislev: Tzarina modelována jako addon na Generála; Norse: Were Kin (všechny postavy)
8. **Limity, které jsem zakódoval odhadem:** Goblin Squig Herd = nahrazuje až 2 jednotky Goblins na 1000 b.; Cathay Handguns nahrazují „libovolný počet“ Crossbows (zadáno jako 100 na 1000 b.); Dwarf Handgunners / Chaos Dwarf Blunderbusses / Kislev Bowmen = 1 na 1000 b.
9. **Nenamodelováno** (model to neumí): Earthshaker + Death Rocket dohromady max. 1 na 1000 b. (Chaos Dwarfs); Dwarf Oathstone a infiltrace Rangers; Cathay brigády po 6 jednotkách potřebují 2 Bannermen; magické předměty (str. 88). Nippon Shrine má v tabulce min/max „1“ – modelováno jako max 1 v celé armádě.
10. **Chybějící názvy pravidel** (v textu PDF se nepodařilo najít): Ogre Kingdoms č. 7, Wood Elves č. 10 (Giant Stag), Norse č. 2, Nippon č. 2. V datech jsou jako „Rule N“.
11. **Čísla stran:** `source.page` je tištěné číslo strany s tabulkou Army Selector (strana PDF − 1). U Empire je 6 (zadáno ručně dřív) – možná je potřeba sjednotit.
12. **Lizardmen:** Slann Mage Palanquin má Command 0 (jak je v tabulce) – zkontrolovat, není-li to chyba.
13. **Leopold's Leopard Company** se parseru ztratil (název slitý se sloupcem Type); doplněno ručně z obrázku tabulky: 3/3, zbroj 6+, 60 b., max 1, pravidlo Pikemen.

## C. Dřívější nevyřízené věci (beze změny)

Souhlas/licence od WMRC, D-U-N-S a organizační účet Google Play, Expo účet a první build, ochrana větve `main`.
