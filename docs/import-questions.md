# Import všech armád – otevřené otázky (2. kolo)

Data verze 2.26: 25 armád + Regiments of Renown. Všechna čísla stran jsou **tištěná** (strana PDF − 1). Tabulky Army Selector jsou čtené strojově z PDF (`tools/import/`), proto je dobré je při revizi namátkově porovnat s knihou.

## Co je hotovo podle tvých odpovědí

- Shrnutí všech speciálních pravidel vlastními slovy (~230 pravidel) + číslo z tabulky, volitelný název a tištěná strana. Pravidlo bez názvu se zobrazí jen jako „*7“.
- Fenbeast = volitelná jednotka s cenou 0 (validace povoluje cenu ≥ 0).
- Stojany přidávané k jednotce (Wardancers, Skirmishers, Warhounds) mají `armour` + `armourAlt` a zobrazují se jako „-/5+“ a „-/6+“.
- Regiments of Renown se vynucují kompletně: max. 1 na celých 1000 b., každý jen jednou, Allies Table, vzájemné zákazy, zákaz s jednotkou Dwarfs v Dogs of War, body se počítají do armády a „counts as“ zabírá sloty omezených jednotek (nejdražší omezená pěchota / střelci / jízda a vozy / dělostřelectvo, libovolný hrdina, nejdražší nosič s hrůzou u Asarnila, monstrum u Tomb Kings, Rangers u trpaslíků atd.).
- **Allies Table jsem ověřil opticky**: ze stránky 86 jsem detekoval všech 600 buněk (24 regimentů × 25 armád; 441× „+“, 159× „/“) a porovnal s textem z PDF – 0 rozdílů.
- ID: `unit-` jednotky, `char-` postavy, `mount-` nosiče (vozy, draci…) a přídavky k postavám (Anvil, Oathstone, Shrine…). Přídavky k jednotkám (Wardancers, Skirmishers, Warhounds, Salamander, Grail Reliquae) mají `unit-`. Starý Chariot jako jednotka × mount už nekoliduje (`unit-chariots` × `mount-chariot`).
- Kdo smí nést který mount/addon a limity nahrazování jsou odvozené ze speciálních pravidel odkazovaných ve sloupci Special.
- Součet limitů Earthshaker + Death Rocket (Chaos Dwarfs, „dohromady 1 na 1000 b.“), Cathay Handguns (libovolný počet za Crossbows), Dwarf Oathstone a Nippon Shrine (po 1 na celou armádu) jsou namodelované.
- Slann Mage Palanquin (Command 0) a Leopold's Leopard Company jsou podle tebe správně.
- Appka umí zobrazit statistiky a pravidla vybraných jednotek („Quick reference for play“).

## A. Potřebuji rozhodnutí

1. **Gotrek and Felix v armádě Dogs of War.** V knize (str. 87) mají Mengil's Manflyers, Ruglud's Orcs, Oglah Khan's Wolfboyz i Asarnil zákaz „nelze najmout společně s Dwarfs v armádě Dogs of War“ (tj. s jednotkou *Dwarfs* v seznamu Dogs of War). U Gotreka a Felixe takový zákaz nestojí, jejich zákazy jsou jen proti těmto čtyřem regimentům. Udělal jsem to přesně podle textu: G&F mohou do armády Dogs of War s jednotkou Dwarfs. Je to tak záměr, nebo tam zákaz chybí? (Otázka se netýká tabulky „kdo smí najmout co“ – ta je ověřená.)
2. **Dva regimenty a stejný slot.** Při 2000 b. smí armáda najmout dva regimenty. Pokud oba „count as highest point value limited infantry“, zabírají teď **oba tu samou** nejdražší omezenou jednotku (např. u trpaslíků dva sloty Rangers z celkových čtyř). Má druhý místo toho zabrat druhou nejdražší?
3. **Kdo smí nést Chariot / Flying Carpet / Elephant.** U Dark Elves a Cathay (Chariot), u Araby (Flying Carpet, Elephant) pravidlo neříká, kdo je smí použít. Dal jsem všechny postavy armády (včetně Generála). Sedí to?
4. **Ogre Kingdoms – číslo pravidla Slave Giant.** Kniha u Slave Giant tiskne pravidlo „5“, ale tabulka odkazuje na „*7“. Použil jsem 7 a jako stranu uvedl stranu tabulky (53), protože text pravidla 7 se mi nepodařilo najít. Můžeš zkontrolovat?
5. **Daemons – Daemonic Wings + Favour of the Gods.** Teď mohou být na jedné postavě **oba najednou** (každý max. jednou). Je to správně?
6. **Birdmen of Catrazza** „count as one flying unit with size value 3 stands“. Nevím, do jakého limitu se to počítá (žádná armáda nemá v tabulce limit na „létající jednotky“), proto Birdmen žádný slot nezabírají. Do čeho se mají počítat?
7. **Voland's Venators, Al Muktar's, Oglah Khan's, Tichi-Huichi's** mají „counts as … cavalry or chariot; v armádě trpaslíků/Skaven jako Rangers/Gutter Runners“. Pravidlo pro trpaslíky/Skaven jsem použil **místo** obecného (jízda), ne navíc. Správně?
8. **Slova „unit-“ vs. „mount-“ u přídavků**: pro přídavky k postavám používám `mount-` (Anvil, Oathstone, Wizard Powers, Daemonic Wings…), i když to nejsou nosiče. Je to v pořádku, nebo chceš samostatný prefix (např. `item-`)?

## B. Co jsem nenamodeloval – rozepsáno

Nic z toho teď appka nehlídá. Rozlišuji dvě věci:

**B1. Pravidla hry, ne sestavování armády (nic nechybí, jen se zobrazí jako text pravidla):**
- Dwarf Rangers: jedna jednotka na 1000 b. se smí vyslat až za hry (infiltrace).
- Cathay „Structure and Discipline“: brigády po 6 jednotkách musí obsahovat aspoň 2 Bannermen. Nejde o výběr armády, ale o rozkazy při hře.
→ Potřebuji jen potvrdit, že je v seznamu armády nemáš chtít kontrolovat.

**B2. Skutečně chybějící: magické předměty (tištěná str. 88, podrobně v základní knize str. 77).**
Jsou to placené přídavky s omezením (např. „Battle Banner – jen General“, „Banner of Shielding major – jen jednotka s armour 5+“, „Ring of Magic – jen Wizard“). Teď je v datech nemáme, takže hodnota armády s předměty nebude sedět. Chceš magické předměty v builderu? Pokud ano, potřebuji vědět: smějí být např. dva stejné předměty v armádě, a chceš, aby appka hlídala podmínky („jen General“, „jen 3 Hits“)? (Regiments of Renown předměty mít nesmějí – to bych pak hlídal také.)

## C. Poznámky k datům

- Empire měla dříve `source.page = 6`; podle pravidla „strana PDF − 1“ je tabulka na tištěné straně 7, opraveno.
- Stránka pravidla = tištěná strana, kde pravidlo začíná (většinou stejná jako tabulka, někdy následující).
- Starší uložené armády z testovacího buildu mají staré id (bez prefixů) a po načtení se ohlásí jako „Unknown unit“. Aplikace nebyla vydaná, proto nemigruji.

## D. Dřívější nevyřízené věci (navazuje po schválení tohoto PR)

Souhlas/licence od WMRC, D-U-N-S a organizační účet Google Play, Expo účet + `eas init` + první preview APK, test na telefonu přes Expo Go, GitHub Pages / ochrana větve `main`, potvrzení application ID.
