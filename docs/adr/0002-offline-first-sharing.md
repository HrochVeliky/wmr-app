# ADR 0002: Offline-first storage, text share codes, no backend for v1

- Status: accepted
- Army data is bundled in the app (`bundled.generated.ts`), so the builder works with no network. Newer or alternative
  data is installed as downloadable packs (see ADR 0004).
- Saved armies are stored locally on the device (AsyncStorage for now; migrate to SQLite if lists/history grow).
- The single exchange format is a **share code**: `WMR1:<army>:<packId>@<packVersion>:<size>:<name>:<entries>`
  (now `WMR2` with separate rules and armies packs and the creation date; WMR1 still loads, see ADR 0005).
  It is human-readable, pastes into any chat, fits in a QR code, and doubles as backup (one code per line).
- Every code carries the data pack it was built with (`packId@version`), so the app can warn or offer a download when it is missing.
- No account system and no server in v1. Optional cloud sync (Supabase/Firebase free tier or a CRDT approach)
  can be added later without changing the format.

## Planned next
QR export/scan, file export/import (`.wmr` text file), system "share" of files, Android auto-backup of app data,
(OTA data updates are covered by ADR 0004.)
