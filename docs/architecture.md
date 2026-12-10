# Architecture

How the parts of Entlang fit together. Keep this short and current.
Module details belong in code comments, TSDoc and Swagger, setup in the root `README.md` (see "Where documentation goes" in `AGENTS.md`).

## Components

| Component | Path | Purpose |
| --- | --- | --- |
| API | `apps/api/` | NestJS REST API, Swagger UI at `/api` |
| Mobile app | `apps/mobile/` | React Native / Expo (planned, ENT-17) |
| Infrastructure | `infrastructure/` | Docker image and Compose setup |

## Data model

The NestJS API uses Prisma with the PostgreSQL driver adapter. `PrismaModule` provides a shared `PrismaService` that opens the connection on startup and disconnects on shutdown. The schema is loaded from `apps/api/src/`, where model files live alongside their owning modules.

The planned 3NF PostgreSQL schema covers six tables (`users`, `refresh_tokens`, `loop_identities`, `planned_routes`, `completed_walks`, `favorite_routes`), keeping planned route snapshots separate from recorded walks.

See the ER diagram: [`diagrams/database/er-diagram.excalidraw.svg`](diagrams/database/er-diagram.excalidraw.svg) (source: [`er-diagram.excalidraw`](diagrams/database/er-diagram.excalidraw)).

## Main flows

_To be filled as features land (e.g. authentication with ENT-20)._
