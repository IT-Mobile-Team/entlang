# Entlang

Planning, tickets and team how-tos: [Linear, project "Entlang"](https://linear.app/it-mobile-team/document/home-e0bbfef4d548).
Rules for AI agents and where docs go: [`AGENTS.md`](AGENTS.md).

## Quick setup

How to set up the repo to start developing: the backend and the mobile app.

### Prerequisites

| Tool | Required? | Notes |
| --- | --- | --- |
| Node.js | Yes (for local development) | Version is pinned in `.nvmrc`. With nvm: `nvm install && nvm use` in the repo root. |
| Docker + Docker Compose v2 | Yes (for the database) | Runs PostgreSQL and optionally the backend. Check with `docker compose version`. |
| Postman | Optional | For API requests and flows. See "How to use Postman" in Linear. |

**Windows:** the repo contains symlinks (`.claude/skills`, `.github/skills`). Enable Developer Mode and run
`git config --global core.symlinks true` before cloning, otherwise they are checked out as plain text files.

### Local setup (backend)

Run the API directly with Node.js for hot reload. Start PostgreSQL first using the database-only setup below or an existing local instance.

```bash
cd apps/api
npm ci
cp .env.example .env   # then adjust values
npx prisma generate
npm run start:dev
```

- Use `npm ci` (not `npm i`) to install exactly the versions from `package-lock.json`.
  Only use `npm i <package>` when you add a new dependency.
- `.env` is gitignored. Never commit it.
- When you add a new environment variable, also add it to `.env.example` with a safe placeholder value
  and to the table below.
- Environment variables are loaded via `@nestjs/config`. Real environment variables (e.g. from Docker Compose)
  take precedence over `.env`.
- `npm ci` also sets up the shared git hooks (`prepare` script sets `core.hooksPath` to `.githooks`).
  Before every commit that touches `apps/api/`, lint and format check run automatically.
  Skip them in an emergency with `git commit --no-verify`.
- All available scripts are in `apps/api/package.json`.

#### Environment variables (`apps/api/.env`)

| Variable | Example | Description |
| --- | --- | --- |
| `PORT` | `3001` | Port the API listens on. Falls back to `3000` if not set. |
| `DATABASE_URL` | `postgresql://postgres:entlang_dev_password@localhost:5432/postgres` | This URL works with the default Compose database. For custom credentials, percent-encode special characters in the password. |

#### Prisma commands

Run these from `apps/api/` after `npm ci`. `npx` uses the project's installed Prisma CLI.

```bash
npx prisma validate                          # validate the schema
npx prisma generate                          # regenerate the client after schema changes
npx prisma migrate dev --name migration_name # create and apply a development migration
npx prisma studio                            # inspect the database in Prisma Studio
```

Validation and generation work without `DATABASE_URL` or a running database. The API, migrations and Studio need a reachable PostgreSQL instance. Once a model is added, create the first migration under `apps/api/prisma/migrations/`, then regenerate the client.

The shared generator and datasource live in `apps/api/src/schema.prisma`. Add model files beside their NestJS modules, for example `apps/api/src/users/user.prisma`. The generated client in `apps/api/src/generated/prisma/` is gitignored.

### Local setup (mobile)

The app uses native code (the MapLibre map), so it runs in a
[development build](https://docs.expo.dev/develop/development-builds/introduction/), not in Expo Go.

- Android: [Android Studio](https://docs.expo.dev/workflow/android-studio-emulator/) with the Android SDK,
  and an emulator or a phone with USB debugging. Works on macOS, Windows and Linux.
- iOS: macOS with [Xcode](https://docs.expo.dev/workflow/ios-simulator/) for the simulator or an iPhone.
  Without a Mac, iOS builds need EAS Build.

```bash
cd apps/mobile
npm ci
npm run android   # or: npm run ios
```

- The first run builds the native app and installs it on the running emulator, simulator or connected device.
  This takes a few minutes. Afterwards, `npm start` is enough for JavaScript changes.
- Build again after adding a package with native code or changing `app.json`. Run `npx expo prebuild --clean`
  first, so the native folders pick up the new config, then `npm run android` or `npm run ios`.
  The generated `android/` and `ios/` folders are not committed.
- Install Expo packages with `npx expo install <package>` so the versions match the SDK.
  `npm run doctor` runs [Expo Doctor](https://docs.expo.dev/develop/tools/#expo-doctor) to check this.
- All available scripts are in `apps/mobile/package.json`.

### Docker Compose

Starts the database and backend with local development defaults. An `infrastructure/.env` file is optional.

```bash
cd infrastructure
docker compose up --build -d
```

Services (ports, images and volumes: see `infrastructure/compose.yaml`):

- `db`: PostgreSQL. Data is kept in the `postgres_data` volume.
- `backend`: the NestJS API, built from `infrastructure/Dockerfile` with the repo root as build context.
  Reachable at `http://localhost:3001` by default.

With the defaults, the local API, Prisma Studio, and other tools on your machine can connect using
`postgresql://postgres:entlang_dev_password@localhost:5432/postgres`. The backend container reaches PostgreSQL at
`postgresql://postgres:entlang_dev_password@db:5432/postgres`. The published database port is bound to the host's loopback interface.

#### Optional overrides (`infrastructure/.env`)

| Variable | Default | Description |
| --- | --- | --- |
| `DB_PASSWORD` | `entlang_dev_password` | Password for the `postgres` user when a volume is first initialized. For a volume you already initialized, set `DB_PASSWORD` to its original password. |
| `BACKEND_PORT` | `3001` | Host port for the API. |
| `DATABASE_URL` | Built from `DB_PASSWORD` and the `db` service hostname | Set this explicitly when the password contains URL-reserved characters. Use the same password as `DB_PASSWORD`, percent-encoded for the URL. |

To customize these settings, copy `infrastructure/.env.example` to `infrastructure/.env` and edit the values. The file is gitignored. `.env` files, `node_modules`, `dist` and `.git` are never copied
into the Docker image (see `infrastructure/Dockerfile.dockerignore`).

#### Useful commands

Run these inside `infrastructure/`:

```bash
docker compose up --build -d   # build and start everything in the background
docker compose logs -f backend # follow the API logs
docker compose ps              # show running containers
docker compose down            # stop and remove containers (data is kept)
docker compose down -v         # stop and DELETE the database volume (fresh DB)
```

To build only the backend image, run this in the repo root:

```bash
docker build -f infrastructure/Dockerfile -t entlang_backend .
```

### Recommended: only the database in Docker

Set up the local API as shown above, then run only PostgreSQL in Docker and start the API locally with hot reload.

```bash
cd infrastructure
docker compose up -d db

cd ../apps/api
npm run start:dev
```

The URL in `apps/api/.env.example` matches the default database. If you customize the database credentials, update `apps/api/.env` to match.

### Check that it works

With the API running, `<PORT>` is `PORT` from `apps/api/.env` locally, or `BACKEND_PORT` with Docker Compose:

- API: `http://localhost:<PORT>/`
- Swagger UI: `http://localhost:<PORT>/api`
- OpenAPI spec: `http://localhost:<PORT>/api-json`

### Before you push

Run the CI checks (see "Checks" in [`AGENTS.md`](AGENTS.md)).
