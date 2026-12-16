# ENT-64: Add shared mobile typography and shadow tokens

Ticket: https://linear.app/it-mobile-team/issue/ENT-64 · Date: 2026-12-16
Builds on: ENT-52, ENT-24 · Related: ENT-58

## Goal

Share text styles and shadows across mobile screens, starting with the Maps work in ENT-58.

## Decisions

- Use the original frames above the duplicate row on the Figma prototyp page. Variants are
  included. The seven named styles cover only part of the text on those frames.
- Bundle four individual Google Fonts assets and load them with expo-font in the root layout.
  This works in Expo Go and development builds without a network font service. Embedding fonts
  with the config plugin would require a native rebuild and would not cover Expo Go.
- Give each face its own family name so Android selects the correct file without a weight
  override. Hold the splash screen until loading settles and report failures in development.
- Set a white splash background explicitly. With SDK 58 the plugin skips native setup
  without options, leaving Android without the splash manager registration.
- Use Quicksand Medium for the single Regular prompt on Maps. Use Quicksand Bold for the
  button style instead of adding Nunito for two reused button variants and one context menu.
  These are deliberate project choices. Figma still contains the original values.
- Align Expo, Expo Router, the status bar, React Native, screens and jest-expo with SDK 58
  using `expo install --fix`. All six version warnings also occurred on develop at 1b5494e.

## Final scope

- Four font utilities, seven named text styles plus display/m, body/s and button in
  `apps/mobile/global.css`. Use `text-label-m` for a complete style or combine
  `font-comfortaa-bold` with a screen-specific size and line height for the step ring.
- The four shadow utilities reproduce box1, box/Shadow, box/shadow light and the drop shadow
  of Button NEW. Blur, radii, individual screen updates and the existing tab bar are unchanged.

## Verification

- ESLint, TypeScript, Prettier and all five Jest tests passed. Tests cover the splash hold,
  font keys and navigation on both success and failure.
- Android and iOS Expo exports each contain the four expected TTF assets.
- Expo Doctor passed 20/20 checks after a clean install from the updated lockfile.
- Before the dependency update, Expo Go on Android 15 and iOS 26.3 loaded all four faces.
  A temporary sample rendered all text and shadow utilities with matching resolved styles.
  After the update, both platforms opened Maps in Expo Go without the sample.
- Final local prebuilds in a temporary copy confirmed Android registers SplashScreenManager
  and iOS references the SplashScreen storyboard.

## Open points

- No separate development build was tested. Rebuild existing native clients to pick up the
  splash configuration. Screen owners can adopt the utilities as they implement their screens.

## Contributors

- Daniel Studera (scope), Codex (implementation and verification), Gemini Neon (Figma export
  and code review), Claude Opus (code review)
