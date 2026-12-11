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

The [implemented ERD](diagrams/database/er-diagram.excalidraw.svg) reflects the application tables defined by the integrated Prisma models and migrations. Update the [editable scene](diagrams/database/er-diagram.excalidraw) and regenerate its SVG in the same PR as each schema change.

The [ENT-61 planning preview](diagrams/database/preview/er-diagram.excalidraw.svg) is a frozen design snapshot that may diverge from the implemented schema. The [editable preview](diagrams/database/preview/er-diagram.excalidraw) and [ENT-61 history](history/ENT-61.md) preserve the design and its open decisions.

## Main flows

_To be filled as features land (e.g. authentication with ENT-20)._
