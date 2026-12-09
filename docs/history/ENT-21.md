# ENT-21: Set up Prisma ORM and PostgreSQL data access

Ticket: [ENT-21](https://linear.app/it-mobile-team/issue/ENT-21/set-up-prisma-orm-and-postgresql-data-access) · Date: 2026-12-03
Builds on: ENT-13 and ENT-18

## Goal

Set up Prisma 7 for the NestJS API so future modules can access PostgreSQL through one shared client.

## Decisions

- Reused RevMatchMarket's global Prisma module and service lifecycle. Entlang uses its existing Nest config module to validate the PostgreSQL URL and generates ESM imports with `.js` specifiers for NodeNext.
- Configured Prisma to load `src` as a schema directory. Domain models can live beside their NestJS modules, and one generator emits the shared client. Migrations use `prisma/migrations`.
- Kept the CLI's database URL optional so CI and Docker can validate and generate without credentials. Nest requires the URL at runtime. The existing Compose backend receives it through environment configuration.
- Added a startup query because PrismaPg opens its pool lazily. Nest's signal hooks trigger client disconnect on shutdown.
- Pinned the three Prisma packages to the same release. Scoped an Effect override to `@prisma/config` and refreshed the shared `cross-spawn` lockfile entry to resolve dependency audit findings.

## Final scope

Added the model-free Prisma setup, database CLI scripts, client generation in CI and Docker, and development setup docs. The existing Git ignore rule covers the generated client. ESLint and Prettier exclude it.

## Verification

- `npm run prisma:validate` and `npm run prisma:generate` passed without credentials on Windows and in Docker with networking disabled.
- The migrate and Studio scripts loaded the Prisma configuration and displayed help.
- `npm run lint`, `npm run format:check`, `npm run build`, and `npm test` passed on Windows and in Docker. The Dockerfile also passed its clean `npm ci`, generation, and build steps.
- Disposable PostgreSQL 18 confirmed the startup query. The API served `GET /`, disconnected on SIGTERM, and rejected missing or malformed URLs and incorrect credentials. An isolated Compose project also booted with the example URL and a fresh database volume.
- `npm audit --omit=dev` reported zero findings. The full audit reported ten moderate findings in development tooling.

## Open points

- ENT-18 owns PostgreSQL provisioning. ENT-20 owns user and authentication work. Create the first migration when the first model is added.

## Contributors

- Developer (scope and reference), Codex (implementation and verification). Git AI statistics are unavailable before the ticket changes are committed.

## Follow-up · 2026-12-09

- Replaced the four npm aliases with `npx prisma` commands in the README, CI, and Dockerfile. The CLI and its env loader remain development dependencies. The client, adapter, and PostgreSQL driver are runtime dependencies.
- Kept the scoped Effect override because Prisma 7.10.1 still pins the affected Effect release. [Security advisory](https://github.com/advisories/GHSA-7589-6fvf-x4pw)
- Made the Compose development defaults match the local API's example URL. The published database port is bound to loopback, and `infrastructure/.env` can override the defaults.
- Re-ran schema validation, client generation, lint, formatting, build, and the unit test on Windows and in Docker. A clean Docker build and a fresh Compose project without an env file passed. The Compose smoke test used temporary host ports and verified API and host database access.
- Split API liveness at `/health` from PostgreSQL readiness at `/db-health`. Removed the timeout overrides so the database probe uses the same adapter configuration as application queries. Kept the startup query because PrismaPg opens connections lazily.
- Re-ran all API CI checks. A disposable PostgreSQL instance verified that liveness survives an outage, database readiness returns 503 and recovers after restart, and API startup fails when PostgreSQL is unreachable.
