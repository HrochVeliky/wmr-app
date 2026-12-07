# ADR 0005: Separate Rules and Armies packs, army metadata, share code WMR2

- Status: accepted
- Refines ADR 0004 (packs now have a type) and ADR 0002 (share code format).

## Problem
The rulebook (Warmaster Revolution 2.1.0) and the army book (Armies 2.26) are versioned independently. A single
data pack mixed both, so a new version of one book meant a new version of everything, and a saved army could not
say which rules it was built with. Future migrations between rules and army versions need that information.

## Decision
- Two pack types (`type` in every pack, index entry and `pack.json`):
  - **rules** (`wmr-rules`, version = rulebook version): everything from the rulebook. Today: general magic items
    and the general carrying rules (`maxPerHost`, `uniquePerArmy`, `troopTypes`, `flyingAllowed`; rulebook
    p. 76-77). Content that appears in both books (e.g. magic items, summarised on Armies p. 88) belongs here.
  - **armies** (`wmr-armies`, version = army book version): army lists, army-specific items and upgrades,
    Regiments of Renown, army selection (`selection`: per full `tierPoints`, `generals` per army; Armies p. 4) and
    `rulesCompat` = the rules pack id and versions the army book was written for. The source `pack.json` may list
    `order` (army ids in the order of the army book's contents); the build emits `armies` in that order.
- `wmr-armies-experimental` extends `wmr-armies`. Extending is only allowed between armies packs.
  Besides whole armies (`armies/`, replacing the army with the same id or adding a new one, after the official ones)
  an extending pack may carry patches (`patches/<army>.json`, `ArmyPatch`) that add or replace units, rules, items,
  spells and limits of a base army. The build applies them, so the finished pack holds ordinary armies.
- The app bundles one pack of each type and keeps one **active** pack per type. Installing, switching and removing
  work per type; `isCompatible(rules, armies)` checks `rulesCompat` and the app warns when it does not match.
- Game logic stays in `@wmr/core`; packs only carry data and parameters (`packContext(rules, armies)` builds what
  validation needs).
- `schema` is 3. Older apps see the new packs as "needs a newer app"; this app ignores stored packs without a type.

## Saved army metadata
Every `ArmyList` carries `rules` and `armies` (`id@version` of the packs it was built with), `createdAt`
(ISO 8601 UTC, seconds), `updatedAt` (set on save) and `importedAt` (set when the army comes from a share code
or backup). `updatedAt` and `importedAt` are local to the device and not part of the share code; `createdAt` travels
with the code. An army validates against exactly those packs
when installed; otherwise against the active pack of that type, with a notice.

## Share code WMR2
`WMR2:<army>:<rulesId>@<ver>:<armiesId>@<ver>:<size>:<created>:<name>:<entries>`, `created` = `20261207T074155Z`.
The creation date travels with the army, so a backup (one code per line) keeps it.

**No migration from the old format:** the old format was barely used, so WMR1 codes and armies saved by older
app versions are not converted (decided by the project owner). Unit ids did not change.
