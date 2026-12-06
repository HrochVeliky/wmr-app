# ADR 0001: TypeScript monorepo with Expo

- Status: accepted
- One language (TypeScript) for data tooling, game logic, mobile, tablet and web.
- `packages/core` and `packages/data` have no UI dependencies and run under plain Node (`node --test`),
  so the rules logic is testable without a phone or emulator.
- `apps/mobile` uses Expo (React Native), which targets Android first and iOS/web later from the same code.
- Hosting and CI on GitHub (free for public repos); builds via EAS Build or GitHub Actions.
