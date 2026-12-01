# ENT-52: Sync mobile color tokens with Figma

Ticket: https://linear.app/it-mobile-team/issue/ENT-52 · Date: 2026-12-01
Builds on: ENT-17 (mobile app setup)

## Goal

Make the Entlang Figma palette available to future mobile screens.

## Decisions

- Use the color variables from the Figma `colors` and `tokens` collections. The two `paper` entries
  share one CSS variable because the semantic entry points to the palette entry.
- Prefix the utilities with `entlang-` to preserve Tailwind defaults. Figma’s `black` aliases
  `charcoal`, and its `white` aliases `cloud-7`. Keep the aliases as CSS references.
- Use `@theme static` so Uniwind can resolve variables in native props even when a screen has
  no matching class. Keep screen integration in the tickets that own those screens.

## Final scope

`apps/mobile/global.css` exposes 20 distinct names for the 21 Figma color variables.
Use `bg-entlang-primary-colour` in a class or `useCSSVariable('--color-entlang-primary-colour')`
for a native color prop.

## Verification

- Mobile ESLint, TypeScript, Prettier with local Windows line endings, and Jest passed.
- Compared the resolved CSS values and generated utilities with Figma. Tailwind’s default
  black and white retained their values.
- Expo exports succeeded on Android and iOS. Both native bundles contain all 20 variables.
- An Expo Go check on the Android emulator rendered a React Native View using both
  `bg-entlang-primary-colour` and `useCSSVariable`. Both rendered `#5FD48C` in the
  screenshot. The forest utility rendered `#2C4F52`.

## Open points

- Future palette changes in Figma need a corresponding update to `global.css`.

## Contributors

- Daniel Studera (scope), Codex GPT-6.2 Sol (implementation and verification)
