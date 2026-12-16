# Architecture

How the parts of Entlang fit together. Keep this short and current.
Module details belong in code comments, TSDoc and Swagger, setup in the root `README.md` (see "Where documentation goes" in `AGENTS.md`).

## Components

| Component | Path | Purpose |
| --- | --- | --- |
| API | `apps/api/` | NestJS REST API, Swagger UI at `/api` |
| Mobile app | `apps/mobile/` | React Native / Expo |
| Infrastructure | `infrastructure/` | Docker image and Compose setup |

## Data model

The NestJS API uses Prisma with the PostgreSQL driver adapter. `PrismaModule` provides a shared `PrismaService` that opens the connection on startup and disconnects on shutdown. The schema is loaded from `apps/api/src/`, where model files live alongside their owning modules.

See the ER diagram: [`diagrams/database/er-diagram.excalidraw.svg`](diagrams/database/er-diagram.excalidraw.svg)

## Main flows

The mobile app opens on Maps. Expo Router groups Maps, Statistics, Favorites, and Settings
in `apps/mobile/src/app/(tabs)/`. Screens that open over the tabs, such as the step-budget
screen from ENT-29, belong in the root stack.

The mobile root layout loads bundled fonts before mounting the stack. If loading fails,
the app still opens. Shared colors, font families, text styles and shadows live in
`apps/mobile/global.css`. Use a complete style such as `text-label-m`, or select a specific
face such as `font-quicksand-semibold` for custom sizes. Avoid adding a separate font weight.
