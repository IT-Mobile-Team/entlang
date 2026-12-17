# ENT-58: Maps: Build the route explorer start screen

Ticket: https://linear.app/it-mobile-team/issue/ENT-58 · Date: 2026-12-17
Builds on: ENT-50, ENT-52, ENT-64 · Related: ENT-11, ENT-29, ENT-30, ENT-36, ENT-40

## Goal

Replace the Maps tab placeholder with the route explorer start screen: full-screen map,
step-goal card in the upper right, and route entry card in the lower right.

## Decisions

- **MapLibre React Native + OpenFreeMap Positron**: Free, no API key or tile limits, and
  supports native GeoJSON route layers for ENT-30 (following ENT-11 research). Rejected:
  Mapbox (cost/lock-in, ENT-26) and `react-native-maps` (rigid styling, Google billing on
  Android). Consequence: mobile now requires an Expo development build (`expo-dev-client`)
  instead of Expo Go, with fixed `com.entlang.app` bundle/package identifiers.
- **Vendored map style**: Copied OpenFreeMap's Positron JSON into the repo and recolored
  layers in `map-style.ts` using the Entlang palette; switching tile servers later only
  changes URLs in `openfreemap-positron.json`. Default view is St. Pölten with no location
  request or API call on open; rotation and pitch are disabled without a compass.
- **Shared UI primitives**: Extracted `EntlangMap` (accepting `children` and `cameraRef`
  for ENT-30), `FloatingCard`, `ProgressRing`, and `useFloatingTabBar` so overlays and the
  OpenStreetMap attribution stay aligned with the floating tab bar across safe areas.
- **No invented values or dead buttons**: `StepGoalCard` hides without a goal and never
  treats missing Health steps as `0`; `RouteEntryCard` disables buttons without callbacks.
  No global store was added here to avoid dead scaffolding ahead of ENT-36 and ENT-40.
- **Docs cleanup**: Removed `apps/mobile/README.md` per `AGENTS.md` ("No READMEs in
  `apps/*`"), moving mobile setup into root `README.md` and conventions into
  `docs/architecture.md`.

## Final scope

Built the Maps start screen matching Figma "Routing Startscreen V1" (`37-1323`) with the
shared typography and shadow tokens from ENT-64 (`Quicksand Medium` prompt, 7px card
shadow). Both entry buttons start disabled until ENT-29 and route suggestions connect.

## Verification

- `npm run lint`, `npm run format:check`, `npm run typecheck`, and `npm test` (iOS +
  Android presets, 13/13 tests) passed in `apps/mobile/`.
- MapLibre `validateStyleMin` passed (52 layers, 0 errors); `git diff HEAD --check` clean.
- Verified visually on iPhone 17 Simulator, Android emulator, and physical iPhone 13
  (development builds, including all three `StepGoalCard` states tested before removing
  temporary props).

## Open points

- **ENT-29**: Connect `onPlanRoute` on `RouteEntryCard`.
- **ENT-36 / ENT-40**: Pass the saved daily goal and today's steps into `StepGoalCard`
  (recommendation: a small persisted store such as Zustand + AsyncStorage/`expo-sqlite/kv-store`
  for the goal in ENT-36, and a live Health hook returning `number | undefined` in ENT-40).
- **Before App Store / Play Store release**: Add an in-app Licenses/Credits screen for the
  OpenFreeMap, OpenMapTiles, and OpenStreetMap notices, and test cold-start offline recovery.

## Contributors

- Daniel Studera (ticket, review, device testing), Claude Opus 5.5 (implementation),
  Gemini 4 Neon (reviews, final fixes), Codex GPT-6.3 Astra (reviews)
