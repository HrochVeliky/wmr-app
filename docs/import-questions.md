# Import všech armád – otevřené otázky (3. kolo)

Data verze 2.26: 25 armád, Regiments of Renown a magické předměty. Všechna čísla stran jsou **tištěná** (strana PDF − 1). Tabulky Army Selector jsou čtené strojově z PDF (`tools/import/`), proto je dobré je při revizi namátkově porovnat s knihou.

## Co je hotovo

- Shrnutí všech speciálních pravidel vlastními slovy + číslo z tabulky, volitelný název a tištěná strana. Pravidla pro hru (např. infiltrace) i armádní pravidla (Undead, pravidla Beastmanů v lese…) jsou v datech a appka je ukazuje v náhledu pro hru; při sestavování armády se nehlídají.
- Regiments of Renown se vynucují kompletně: max. 1 na 1000 b., Allies Table ověřená opticky na všech 600 buňkách, vzájemné zákazy mezi regimenty, náhrada jiné jednotky. Každý regiment zabírá jeden slot nejdražší omezené jednotky armády (u Dwarfs Rangers). Birdmen of Catrazza zabírají jednu omezenou létající jednotku o 3 stojanech (velikost podle sloupce Unit size, létání podle special rules; každá armáda, která je smí najmout, má právě jednu takovou jednotku: Araby Magic Carpets, Bretonnia Pegasus Knights, Dogs of War vlastní Birdmen, High Elves Giant Eagles, Nippon Tengu, Norse Valkyries).
- **Magické předměty** (obecné, pravidla str. 77–78, 18 kusů): standardy, zbraně a zařízení, ceny, stupně superior/major/minor podle jednotky, podmínky nositele (General / Wizard / Runesmith, Hits, Armour, Attacks), jeden magický předmět na jednotku nebo postavu, každý předmět v armádě jen jednou, Orb of Majesty a Sceptre of Sovereignty ne pro Dark a High Elves. Magické předměty nesmí mít monstra, válečné stroje ani **létající jednotky** (úvod kapitoly Magic Items; příznak `flying` je odvozený ze special rules) a jednotky, kterým to zakazuje armádní kniha (`noItems`): Daemon Swarm, Nippon Oni, Komainu a Tengu, Norse Ulfwerener, Ogre Gnoblars, Skaven Rat Swarms, Vampire Counts Dire Wolves a Ethereal Host, Wood Elf Treeman Ancient a Branchwraith.
- Armádní pravidla dovolují Tzarině, Sorcerer Lordovi a Daemon Overlordovi s Wizard Powers nést předměty omezené na Wizardy (zároveň si drží předměty pro Generála). Slann, Grey Seer a Vampire Lord jsou Wizardi, Dwarf Runesmith smí nést předměty „Wizard or Runesmith“.
- Obecné předměty jsou v balíčku (`items.json`), **armádně specifické** v souboru armády (`items`). Prefix `item-` mají obě skupiny; armádní jsou dnes jen vylepšení postav: Dwarf Anvil a Oathstone, Kislev Tzarina, Chaos Dwarf Sorcerer Lord, Nippon Shrine, Daemonic Wings, Favour of the Gods a Wizard Powers.
- Náhled pro hru ukazuje statistiky jednotek, jejich pravidla, předměty (stupeň, cena, kdo ho nese, strana) a armádní pravidla.
- Formát balíčku má teď schéma 2; starší sestavení appky ho odmítne s hláškou „potřebuje novější appku“ místo pádu.

## A. Potřebuji rozhodnutí

1. **Stupně Battle Banner a Banner of Fortune.** Kniha: superior = „5 a více útoků při náboji“, major = „jen 3 útoky“, minor = „jen 2 útoky“. Útoky při náboji počítám podle tabulky modifikátorů (str. 41): základ +1, u vozů a monster celkem +2. Chariot se 3 útoky má při náboji 5, takže splňuje superior i major; beru superior (dražší, silnější). Souhlasí?
2. **Armádní vylepšení a pravidlo „jeden magický předmět“.** Oathstone, Anvil, Shrine, Daemonic Wings, Favour of the Gods apod. nepočítám jako magické předměty, takže např. Dwarf Hero s Oathstone smí mít ještě Sword of Might. Je to tak, nebo se vylepšení počítá jako jeho jediný předmět?
3. **Nippon Shugenja a Scroll of Dispelling.** Kniha dává Scroll jen Wizardovi a Dwarf Runesmithovi. Shugenja (anti-magic podle pravidla 9) tedy Scroll **nemá** (jiné předměty ano, je to Hero). Chceš to tak nechat?
4. **Postavy na létajících jednotkách a monstrech.** Pravidlo zakazuje předměty monstrům, strojům a létajícím jednotkám. Postavy (včetně těch, které jedou na létajícím mountu nebo mají Daemonic Wings) zatím smějí předměty nést vždy. Je to správně?
5. **Regiments of Renown a předměty.** Regimenty se najímají jako celek a appka u nich žádný předmět nenabízí. Je to správně, nebo smějí nést předměty podle stejných pravidel jako ostatní jednotky?
6. **Armádně specifické magické předměty.** V přiložených knihách žádné nejsou kromě vylepšení výše; strukturu (`items` v armádě) appka umí i pro další. Víš o nějakých, které mám doplnit (např. do experimentálního balíčku)?

## B. Poznámky k datům

- Cena předmětů se přičítá k ceně jednotky nebo postavy a appka ukazuje celkovou cenu záznamu.
- Stránka pravidla = tištěná strana, kde pravidlo začíná (většinou stejná jako tabulka, někdy následující).
- Starší uložené armády z testovacího buildu mají staré id (bez prefixů) a po načtení se ohlásí jako „Unknown unit“. Aplikace nebyla vydaná, proto nemigruji.

## C. Dřívější nevyřízené věci (navazují po schválení tohoto PR)

Souhlas/licence od WMRC, D-U-N-S a organizační účet Google Play, Expo účet + `eas init` + první preview APK, test na telefonu přes Expo Go, GitHub Pages / ochrana větve `main`, potvrzení application ID.
