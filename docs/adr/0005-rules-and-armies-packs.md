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
    `rulesCompat` = the rules pack id and versions the army book was written for.
- `wmr-armies-experimental` extends `wmr-armies`. Extending is only allowed between armies packs.
- The app bundles one pack of each type and keeps one **active** pack per type. Installing, switching and removing
  work per type; `isCompatible(rules, armies)` checks `rulesCompat` and the app warns when it does not match.
- Game logic stays in `@wmr/core`; packs only carry data and parameters (`packContext(rules, armies)` builds what
  validation needs).
- `schema` is 3. Older apps see the new packs as "needs a newer app"; this app ignores stored packs without a type.

## Saved army metadata
Every `ArmyList` carries `rules` and `armies` (`id@version` of the packs it was built with), `createdAt`
(ISO 8601 UTC, seconds) and `updatedAt` (set on save, not shared). An army validates against exactly those packs
when installed; otherwise against the active pack of that type, with a notice.

## Share code WMR2
`WMR2:<army>:<rulesId>@<ver>:<armiesId>@<ver>:<size>:<created>:<name>:<entries>`, `created` = `20261207T074155Z`.
The creation date travels with the army, so a backup (one code per line) keeps it.

**WMR1 codes keep working:** they are decoded with `rules = wmr-rules@2.1.0` (the rulebook the old general items
came from) and `armies` renamed from the old pack (`wmr-official` → `wmr-armies`, `wmr-experimental` →
`wmr-armies-experimental`, same version; custom ids unchanged). WMR1 has no date: armies saved in the old storage
get the time of the migration as `createdAt`, imported WMR1 codes the time of the import. Unit ids did not change.
