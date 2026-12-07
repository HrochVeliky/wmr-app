# Synchronizace armád – logika

Popis toho, jak appka zálohuje a synchronizuje armády. Slouží k revizi; při změně chování
aktualizovat i tento dokument. Nastavení Googlu: [google-sync-setup.md](google-sync-setup.md).

## Zásady

- Synchronizace je **volitelná**. Dokud ji uživatel v Nastavení nezapne, appka nenačte žádný
  kód Googlu a s Googlem vůbec nekomunikuje. Vše funguje offline a bez přihlášení.
- **Hlavní kopie jsou vždy místní data.** Disk je jen místo pro výměnu mezi zařízeními.
  Když synchronizace selže (offline, vypršelé přihlášení), nic se neztratí; doběhne příště.
- Data leží ve skryté složce aplikace na Disku uživatele (`appDataFolder`, scope
  `drive.appdata`), v jednom souboru `armies.json`. Appka nevidí jiné soubory a jiné appky
  nevidí tento.

## Data

Každá armáda má globální `uid` (UUID, stejné na všech zařízeních) a čas poslední úpravy
`updatedAt`. Smazaná armáda zanechá záznam o smazání (`uid` + `deletedAt`, tzv. tombstone),
aby se nevrátila z jiného zařízení. Formát souboru je stejný jako u ruční zálohy
(`wmr-armies-backup` v1), jen navíc obsahuje `deleted`.

Místní klíče: `wmr.armies.v2` (armády), `wmr.armies.deleted.v1` (záznamy o smazání),
`wmr.sync.v1` (zapnuto, účet, čas poslední synchronizace, verze armád na Disku),
`wmr.backup.v1` (stav ruční zálohy).

## Jedna synchronizace (`syncWithDrive`, packages/core/src/drive.ts)

1. Najít a stáhnout `armies.json` (pokud existuje).
2. Sloučit s místním stavem (`mergeArmies`, režim sync), armádu po armádě podle `uid`:
   - armáda jen na jedné straně → přidá se na druhou,
   - armáda na obou stranách → **vyhrává novější `updatedAt`**,
   - záznam o smazání vyhrává, pokud je novější než poslední úprava armády; armáda upravená
     po smazání přežije a záznam o smazání se zahodí,
   - záznamy o smazání se přenášejí na všechna zařízení.
3. Pokud se výsledek liší od souboru na Disku, nahrát ho. Těsně před nahráním se ověří, že
   soubor mezitím nezměnilo jiné zařízení (pole `version`); pokud ano, postup se opakuje
   (nejvýš 3 pokusy).
4. Výsledek se uloží místně; úpravy, které uživatel udělal během synchronizace, se zachovají
   a odešlou dalším během.

Když synchronizace nic nezměnila, na Disk se nic nenahrává (jen dotaz a stažení souboru).

## Kdy se synchronizuje (apps/mobile/src/sync/useDriveSync.ts, schedule.ts)

| Událost | Kdy |
| --- | --- |
| Spuštění appky / návrat do appky | hned |
| Změna armády (přidání jednotky, přejmenování, smazání…) | po **10 s bez další změny**; každá další změna čekání prodlouží o dalších 10 s |
| Souvislé úpravy bez přestávky | nejpozději **60 s po první neodeslané změně** |
| Odchod z detailu armády (zpět, jiná záložka) | hned, pokud jsou neodeslané změny |
| Odchod z appky (přepnutí jinam, zavření) | hned, pokud jsou neodeslané změny |
| Ruční „Synchronizovat teď“ v Nastavení | hned (smí ukázat přihlášení) |
| Změny, které přišly během běžící synchronizace | další běh se stejným čekáním (10 s / max 60 s) |

Dvě synchronizace nikdy neběží současně. Změna, kterou přinesla sama synchronizace
(armády z jiného zařízení), další synchronizaci nespouští.

Odhad zátěže: při souvislé práci nejvýš 1 synchronizace za minutu (2–3 požadavky na Disk,
při nahrání 3–4). Limit Drive API je řádově tisíce požadavků za minutu na uživatele.

## Stav pro uživatele

- **Seznam armád:** u každé armády malá ikona – mráček s fajfkou (verze je na Disku),
  mráček se šipkou (čeká na odeslání / synchronizuji), přeškrtnutý mráček (problém: offline,
  nutné přihlášení, chyba, soubor z novější verze appky). Bez zapnuté synchronizace se místo
  toho ukazuje štít „beze změny od poslední ruční zálohy“.
- **Detail armády:** stejná ikona v horní liště; klepnutím se zobrazí popis stavu.
- **Nastavení:** účet, čas poslední synchronizace, stav, „Synchronizovat teď“, odpojení
  (volitelně se smazáním souboru na Disku; místní armády zůstanou).

Chyby se nehlásí vyskakovacím oknem, jen stavem ikon a v Nastavení.

## Přihlášení

- **Web:** Google Identity Services (token model). Token platí asi hodinu a uloží se jen do
  `sessionStorage`; po vypršení automatická synchronizace stojí a v Nastavení je
  „Přihlásit znovu“. Bez obnovovacího tokenu, appka nemá serverovou část.
- **Android:** nativní přihlášení Google (react-native-nitro-google-signin), token obnovuje
  systém sám.

## Ruční záloha do souboru

Nezávislá na synchronizaci: Nastavení → „Záloha a přenos“ uloží všechny armády do souboru
JSON. Import zálohy armády jen slučuje (nic nemaže); armáda smazaná na tomto zařízení se
importem obnoví.

## Otevřené body

- Webový token vyprší po hodině; delší sezení na webu znamená klepnout na „Přihlásit znovu“.
- Záznamy o smazání se zatím uchovávají trvale (jsou malé; případné pročištění později).
