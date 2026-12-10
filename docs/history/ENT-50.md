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
the four Lucide icons from Figma, including a heart for Favorites, and a green dot
(`#5fd48c`) for the selected tab.

## Verification

- Mobile ESLint, Prettier with local Windows line endings, TypeScript, and Jest passed.
- Android and iOS Expo exports succeeded.
- Android emulator: opened all four tabs, checked the safe-area spacing and the spacing
  around the green dot, and inspected the tab labels and selection in the accessibility tree.
- Expo's compatibility check reports existing version drift in Expo, Expo Router, and Jest Expo.

## Open points

- Verify the entry to Maps once App Setup (ENT-36) is integrated.
- Verify Liquid Glass, VoiceOver, and TalkBack on their respective platforms.

## Contributors

- Daniel Studera (ticket), Codex GPT-6.2 Sol (implementation), Gemini 4 Neon (review)
