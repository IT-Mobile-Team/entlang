# ENT-29: Step budget input

Ticket: https://linear.app/it-mobile-team/issue/ENT-29 · PR: [#7](https://github.com/IT-Mobile-Team/entlang/pull/7) · Date: 2026-12-01
Builds on: ENT-17 (mobile app setup), ENT-24 (mockups)

## Goal

Users choose how many steps they want to walk with a slider, and the app shows roughly how far that is.

## Decisions

- **Logic and screen are separate**: the math and the checks are in `src/features/step-budget/`, the screen is `src/app/budget.tsx`. That's how the mobile README wants it, and it makes the logic easy to test.
- **Slider instead of a number field**: the budget is set with a slider from 1,000 to 8,000 steps in steps of 10, starting at 3,760, like the Figma screen "plan a route." Daniel confirmed the slider in PR #7. The step count and "≈ X km" are shown above it.
- **Numbers are from Figma for now**: 1,000 to 8,000 steps, a start value of 3,760, and 0.7 m per step (3,760 steps ≈ 2.6 km, same as the design). They're all in one place (`step-budget.ts`), so they're easy to change once we agree on them (ENT-25).
- **Theme colors**: the screen uses the ENT-52 theme colors. The slider can't take class names, so its colors are read with `useCSSVariable`.
- **The button doesn't go anywhere yet**: the route preview (ENT-30) doesn't exist yet. For now the button ("suggest 3 routes") just turns off when the input is invalid. With a slider the value is always in range, so in practice it stays on.

## Final scope

Still in progress. What's there so far: the "plan a route." screen with a back arrow that returns to the previous screen, the step slider with the step count and estimated distance, the "suggest 3 routes" button, and tests for the math and the checks. The temporary link on the home screen is removed, so the screen has no entry point until the Maps start screen (ENT-58) is merged.

## Verification

- Mobile lint, typecheck and `npm test` pass
- Tested on my Android phone with Expo Go → the slider updates the steps and the distance, and both the back arrow and the Android back button return to Maps

## Open points

- The entry from Maps ("Plan a route") waits for the Maps start screen (ENT-58).
- Step length and min/max still need a team OK (ENT-25).
- Pass the budget to the route preview (ENT-30).

## Contributors

- Ali Pilehvari (implementation, review), Claude Code (Claude Sonnet 5.5)