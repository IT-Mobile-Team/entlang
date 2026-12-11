# ENT-26: Write the tech stack ADR

Ticket: https://linear.app/it-mobile-team/issue/ENT-26 · PR: #6 · Date: 2026-11-17
Builds on: ENT-11, ENT-12, ENT-13, ENT-17, ENT-20, ENT-21, ENT-23, Nov 10 meeting

## Goal

Record our main technical decisions in one place, for the team and for the professors on Nov 19.

## Decisions

### 1. App: React Native, Expo, TypeScript

- **Context:** The app must run on iOS and Android. Daniel already has experience with React Native, and the rest of the team may know React. Expo makes development easier and comes with many useful tools and packages, e.g. native Kotlin/Swift modules (Daniel, PR #6).
- **Decision:** React Native with Expo (SDK 58) and TypeScript in `apps/mobile` (ENT-17).
- **Consequences:** Expo packages must match the SDK version. `npm run doctor` checks this (ENT-17, `apps/mobile/README.md`).

### 2. UI library, icons, styling

- **Context:** This was left open in the Nov 10 meeting (Expo UI? Lucide? Tailwind?). The team already knows Tailwind from web development and wanted to try it in a mobile app. Uniwind allows familiar classes while learning how this works with React Native styling (Daniel, PR #6).
- **Decision:** Styling uses the free, MIT-licensed Uniwind package with Tailwind CSS v4, without paid dependencies (ENT-17, PR #5). UI library: Expo UI for now, no other library planned (Daniel, PR #6). Icon set is still open (see Open points).
- **Consequences:** Screens are styled with Tailwind classes in `className`. Class names must be complete strings, so Tailwind can detect them (`apps/mobile/README.md`, PR #5).

### 3. API: NestJS · Database: PostgreSQL + Prisma

- **Context:** Users have accounts on our own backend (Nov 10 meeting). Prisma follows the proven structure of an earlier project (RevMatchMarket) and matches the ESM setup (ENT-21). NestJS and PostgreSQL were chosen because they are widely used today, the team has personal experience with them, and they scale well (Csongor, PR #6).
- **Decision:** NestJS with TypeScript in `apps/api` (ENT-13). PostgreSQL with Prisma ORM 7 (ENT-21).
- **Consequences:** Endpoints are documented through Swagger at `/api` (Linear doc "How to use Docs directory"). The first database migration is created only after the data model is agreed in ENT-25 (ENT-21).

### 4. Auth: our own JWT, no auth provider

- **Context:** Walk history is stored on the server, so users need accounts (Nov 10 meeting). httpOnly cookies protect against XSS in a browser, which does not apply to a native app, and cookie-based authentication is documented as unreliable in React Native (ENT-20). We use our own JWT for now because Csongor already has experience with this exact setup and it gives us full control. An OAuth provider can be considered later (Csongor, PR #6).
- **Decision:** Our own JWT login in the API. The app sends the token as a bearer token, not as a cookie (ENT-20).
- **Consequences:** The app stores the token securely on the device (ENT-28). Token lifetime is agreed in ENT-25.

### 5. Map and routing: OpenStreetMap-based, self-hosted routing

- **Context:** Mapbox was rejected because of cost and lock-in (Nov 10 meeting).
- **Decision:** Maps and routing are based on OpenStreetMap data, with a self-hosted routing engine. Map library and routing engine are still open (see Open points).
- **Consequences:** The routing engine must be able to generate a loop from a target distance (ENT-23). The public OpenStreetMap tiles are not meant for production app use (ENT-23).
- **Routing candidate:** OpenRouteService’s round-trip API can generate a walking loop from a start point and an approximate target distance. It is a candidate based on the [map research](https://linear.app/it-mobile-team/document/research-map-front-end-backend-f71d82478643). The final routing engine choice remains open in [ENT-12](https://linear.app/it-mobile-team/issue/ENT-12/map-tiles-routing-backend).

### 6. Hosting · CI: GitHub Actions

- **Context:** The server must be online by Dec 17, within the budget from ENT-22 (ENT-23). API and PostgreSQL already run in Docker Compose (`infrastructure/`). GitHub Actions is the default CI/CD option in GitHub and was chosen for simplicity (Jakob, PR #6).
- **Decision:** CI runs on GitHub Actions (`.github/workflows/ci.yml`). Hosting is still open (see Open points).
- **Consequences:** CI currently checks only the API (`.github/workflows/ci.yml`). A mobile job is added in ENT-27.

## Final scope

This document. The decisions above are recorded as decided in the linked tickets and meetings.

## Verification

- Every decision links to the ticket or meeting it comes from.
- Reviewed by: <frontend person>, <backend person>

## Open points

| Open decision | Owner | Ticket |
| --- | --- | --- |
| Icon set | Melanie | ENT-24 |
| Map library | Sander | ENT-11 |
| Routing engine | Jakob | ENT-12 |
| Hosting | Jakob | ENT-23 |

## Contributors

- Ali Pilehvari (research, draft), Claude Opus 5.5 (research, draft)