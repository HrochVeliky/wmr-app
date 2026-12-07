# ADR 0004: Swappable data packs (stable / experimental / custom)

- Status: accepted
- Supersedes the "armies bundled only" part of ADR 0002.
- Refined by ADR 0005: packs have a type (rules / armies), one active pack per type; bundled packs are `wmr-rules`
  and `wmr-armies`.

## Problem
Army data changes (new book versions, committee corrections, developmental armies). Users must be able to get
updates, and switch between stable and experimental data, without reinstalling the app and without a server.

## Decision
Data is shipped as **packs** – self-contained JSON files (`DataPack`) with `id`, `version`, `channel`
(`stable` | `experimental` | `custom`), `schema` and a list of armies.

- **Source:** `packages/data/packs/<pack>/{pack.json, armies/*.json}`. A pack may `extends` another pack
  (one level) and only contain the armies that differ – experimental packs stay small and reviewable.
- **Bundled:** `wmr-official` is compiled into the app (`bundled.generated.ts`). The app works offline from the first
  launch and can always fall back to it; it cannot be removed.
- **Published:** CI builds `index.json` + `packs/<id>-<version>.json` and deploys them to GitHub Pages (free,
  static). `index.json` lists every pack with `sha256`, size and army ids. Nothing runs on a server.
- **On device:** the app downloads packs only on the user's request ("Check for data updates"), verifies
  size limit → SHA-256 → full structural validation (`validatePack`) → id/version match, then stores them
  locally. Several versions can be installed side by side. The user picks the **active** pack.
- **Pinning:** every saved army and every share code stores `packId@version`. An army always validates against the
  pack it was built with, so updating or switching data never silently changes a saved army. The user can
  explicitly "Move to <active pack>" and see what changed (validation issues).
- **Custom packs:** manual import of community/homebrew JSON. Always labelled `custom`; ids starting with `wmr-`
  are reserved for official packs.

## Security
Packs are pure data (no code). Index URLs must be relative (no foreign hosts, no `..`), HTTPS only, size-limited,
hash-checked and schema-validated. The hash protects against corruption and a tampered pack file, but not against a
compromised index/hosting: if that matters later, sign `index.json` (e.g. Ed25519, public key shipped in the app).

## Versioning
`schema` is the pack format version. An app only installs packs with `schema <= PACK_SCHEMA`; newer ones are listed
as "needs a newer app". Pack versions are free-form (`2.26`, `2.27-exp.1`); the index only offers packs not yet
installed.

## Consequences / limits
- Old pack versions disappear from Pages when a new one is published (only the current version of each pack is in
  `index.json`). Devices that already installed a version keep it. To keep an archive online, publish versions under
  `data/archive/` as well (future work).
- Data updates are independent of app releases; app releases are only needed for new schema versions or UI/logic.
