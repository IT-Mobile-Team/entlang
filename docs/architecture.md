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

The mobile app opens on Maps. The map uses MapLibre React Native with vector tiles from
OpenFreeMap (no API key). `apps/mobile/src/components/map/` holds the shared map component and its style;
screens add route layers as children and place their cards on top. Native code means the app
runs in a development build, not in Expo Go. Expo Router groups Maps, Statistics, Favorites, and Settings
in `apps/mobile/src/app/(tabs)/`. Screens that open over the tabs, such as the step-budget
screen from ENT-29, belong in the root stack.

The mobile root layout loads bundled fonts before mounting the stack. If loading fails,
the app still opens. Shared colors, font families, text styles and shadows live in
`apps/mobile/global.css`. Use a complete style such as `text-label-m`, or select a specific
face such as `font-quicksand-semibold` for custom sizes. Avoid adding a separate font weight.

## Mobile app conventions

- Folders in `apps/mobile/src/`: `app/` holds Expo Router routes (only screens and layouts),
  `components/` UI shared by several features, `features/` code for one feature (e.g.
  `features/route-explorer`), `lib/` code without UI. Create a folder when it gets its first file.
- Import from `src` with the `@/` alias, e.g. `@/components/floating-card`. It is set in `tsconfig.json`.
- Styling uses [Uniwind](https://docs.uniwind.dev/) with Tailwind CSS v4 classes in `className`.
  Class names must be complete strings (`active ? 'bg-green-500' : 'bg-gray-500'`), because
  Tailwind does not detect assembled names like `bg-${color}-500`. Metro generates
  `src/uniwind-types.d.ts`; keep it in version control so typechecks work before Metro starts.
- Tests use Jest (`jest-expo`) and React Native Testing Library. Put them next to the code as
  `*.test.tsx`, or in `__tests__/` for routes, never inside `src/app`, because Expo Router treats
  every file there as a route. `jest.setup.js` stubs the global CSS and the native map, so verify
  styles and the map in an emulator or on a device.
- The app includes code and assets from [Expo's blank TypeScript template](https://github.com/expo/expo/tree/main/templates/expo-template-blank-typescript).
