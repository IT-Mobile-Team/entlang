# ENT-29: Step budget input

Ticket: https://linear.app/it-mobile-team/issue/ENT-29 · PR: [#7](https://github.com/IT-Mobile-Team/entlang/pull/7) · Date: 2026-12-01
Builds on: ENT-17 (mobile app setup), ENT-24 (mockups)

## Goal

Users type in how many steps they want to walk, and the app shows roughly how far that is.

## Decisions

- **Logic and screen are separate**: the math and the checks are in `src/features/step-budget/`, the screen is `src/app/budget.tsx`. That's how the mobile README wants it, and it makes the logic easy to test.
- **Numbers are from Figma for now**: 1,000 to 8,000 steps (like the slider on "Weg planen") and 0.7 m per step (3,760 steps ≈ 2.6 km, same as the design). They're all in one place, so they're easy to change once we agree on them (ENT-25).
- **The button doesn't go anywhere yet**: the route preview (ENT-30) doesn't exist yet. For now the button just turns off when the input is invalid.

## Final scope

Still in progress. What's there so far: the budget screen with steps and distance, checks for empty, zero and too high or too low values, the route button, and tests for the math and the checks. There's a temporary link on the home screen so I can open the budget screen while testing.

## Verification

- `npm test` → all tests pass
- Tested on my Android phone with Expo Go → screen, distance and button show up

## Open points

- Slider (Figma) or number field (ticket)? Waiting for Melanie to confirm the design (ENT-24).
- Min/max and step length still need a team OK (ENT-25).
- Button should open the route preview (ENT-30).
- The test link on the home screen needs to go before merge, or we decide where the budget screen opens.

## Contributors

- Ali Pilehvari (implementation)