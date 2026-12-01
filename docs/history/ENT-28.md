# ENT-28: Registration and login in the app

Ticket: https://linear.app/it-mobile-team/issue/ENT-28 · PR: [#8](https://github.com/IT-Mobile-Team/entlang/pull/8) · Date: 2026-12-01
Builds on: ENT-17 (mobile app setup), ENT-20 (API login), ENT-26 (ADR: own JWT as bearer token)

## Goal

Users can register, log in, stay logged in after reopening the app, and log out.

## Decisions

- **Tokens in expo-secure-store**: the ticket suggests it, and it stores data encrypted (Keychain on iOS, Keystore on Android). Installed with `npx expo install` so the version matches the SDK.
- **Token code in `src/lib/auth/`**: it has no UI, so it goes in `src/lib` like the mobile README says.
- **Access and refresh token**: the ticket wants users to stay logged in after reopening the app, so both are stored. Names may change once the data contract is done (ENT-25).

## Final scope

Still in progress. What's there so far: save, read and clear tokens, with tests.

## Verification

- `npm test` → all tests pass
- `npm run lint`, `npm run typecheck` → no errors
- `npm run doctor` → fails for expo, expo-router and jest-expo (same on develop, not from this PR)

## Open points

- Login and register screens: waiting for the design (ENT-24).
- API calls: waiting for the login backend (ENT-20) and the data contract (ENT-25).
- Error messages (wrong password, email taken, no connection, expired session) and log out.

## Contributors

- Ali Pilehvari (implementation)