# ENT-51: Update Expo SDK to 58.1

Ticket: https://linear.app/it-mobile-team/issue/ENT-51 · PR: #9 · Date: 2026-12-01
Builds on: ENT-17

## Goal

`npm run doctor` failed on `develop` after Expo SDK 58.1 was released. Bring the Expo packages
back in line so `doctor` passes again.

## Decisions

- **Own ticket, separate from the mobile CI job (ENT-27)**: the update unblocks the open mobile
  branches right away and is a small PR. ENT-27 stays with its owner and is blocked by this ticket,
  because a mobile CI job with `doctor` would be red on `develop` until the update is merged.
  Rejected: one combined ticket (would delay the fix and take over a ticket assigned to someone else).
- **`npx expo install --fix` instead of bumping versions by hand**: it picks the versions the SDK
  expects, including patch bumps of `expo-router` and `jest-expo`.

## Final scope

`expo` ~58.0.25 → ~58.1.0, `expo-router` ~58.0.31 → ~58.0.33, `jest-expo` ~58.0.14 → ~58.0.16,
plus the regenerated `package-lock.json`. No code changes.

## Verification

- `npm run doctor` → 20/20 checks passed (before: version mismatch check failed)
- `npm run lint`, `npm run typecheck`, `npm run test:ci` → pass
- `npm run format:check` → passes for the changed files. On Windows with `core.autocrlf=true` it
  flags untouched files because of CRLF line endings; this happens on `develop` too and not in CI (Linux).

## Open points

- Open mobile branches (ENT-28, ENT-29, ENT-50) need to merge `develop`. On a `package-lock.json`
  conflict: take the version from `develop`, then reinstall the branch's own packages with `npx expo install`.
- CRLF vs. Prettier on Windows: a `.gitattributes` with `eol=lf` would fix `format:check` locally.
  No ticket yet.
- Mobile CI job: ENT-27.

## Contributors

- Daniel Studera (implementation, review), Claude Code (Claude Opus 5.5)
- git-ai (`266f663`): 45 of 45 added lines by Claude Opus 5.5, `package-lock.json` excluded
