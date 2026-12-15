# ENT-50: Add bottom tab navigation and scaffold the main screens

Ticket: https://linear.app/it-mobile-team/issue/ENT-50 · Date: 2026-12-01
Builds on: ENT-17

## Goal

Give the app four main screens accessible from a floating bottom bar.

## Decisions

- Use Expo Router's JavaScript tabs for the floating Figma bar and green selection dot.
  The Android `NativeTabs` prototype uses the full-width Material navigation bar, whose
  exposed appearance options could not reproduce the floating shape.
- Start on Maps at `/`. Keep the tab group under the root stack so that ENT-29 can
  open `/budget` above the tabs and return to the previous screen.
- Give Statistics its own tab at `/statistics`; today's steps and walk history belong
  inside that screen when their content is implemented.
- Use native `GlassView` on supported iOS devices and an opaque background elsewhere.
  Use the safe-area insets to position the bar above the gesture area.

## Final scope

Maps, Statistics, Favorites, and Settings each have a placeholder screen. The bar uses
the four Lucide icons from Figma, including a heart for Favorites. Icon colors, the
selected dot, and placeholder backgrounds use the shared ENT-52 theme. The opaque
fallback and shadow have dedicated theme colors to preserve their original values.

## Verification

- Mobile ESLint, Prettier with local Windows line endings, TypeScript, and Jest passed.
- Android and iOS Expo exports succeeded.
- Android emulator: opened all four tabs, checked the safe-area spacing and the spacing
  around the green dot, and inspected the tab labels and selection in the accessibility tree.
- Expo Doctor passed 19 of 20 checks. The version check reported the same five package
  versions as the current `develop` lockfile.

## Open points

- Verify the entry to Maps once App Setup (ENT-36) is integrated.
- Verify Liquid Glass, VoiceOver, and TalkBack on their respective platforms.

## Contributors

- Daniel Studera (ticket), Codex GPT-6.2 Sol (implementation), Gemini 4 Neon (review)
- Codex GPT-6.3 Astra (theme integration review and shadow color). Git AI reports
  95% AI and 5% untracked for the initial feature commit (`b38d78d`).
