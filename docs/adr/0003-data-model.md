# ADR 0003: Army data model

- Status: accepted
- One JSON file per army (inside a data pack, see ADR 0004), mirroring the stat line in the Armies book (type, attacks, hits, armour, command,
  unit size, points, min/max per 1000 points, special-rule references).
- Characters' mounts and add-ons (Griffon, War Altar, Skirmishers) are separate `mount` / `addon` units with an
  `attach` rule; an army entry is a unit plus optional extras.
- Min/max use the book's scaling: full thousands of army size; below 1000 the minimums are ignored.
- Rules outside min/max are declarative (`constraints`, `minCredits`) so new armies rarely need code changes.
- `scripts/build.ts` validates references, merges `extends`, and generates `bundled.generated.ts` (bundler-safe, no
  JSON import attributes) plus the publishable `index.json` / pack files. CI fails if the generated file is stale.
  The same `validatePack` runs in the app on every downloaded or imported pack.
- Importing from the PDF is semi-automatic: extracted text needs a human check (e.g. Cannon unit size 2 should be
  verified against the book).
