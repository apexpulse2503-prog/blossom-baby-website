# Run Blossom Baby Locally on macOS

## Prerequisites

- Node.js 22 or later
- npm
- Docker Desktop for the full-stack option

## Install dependencies

From the project root:

```sh
npm install
npm --prefix apps/api install
```

## Configure the backend

```sh
cp apps/api/.env.example apps/api/.env
```

For Docker Postgres, set `DATABASE_URL` in `apps/api/.env` to:

```dotenv
DATABASE_URL=postgresql://blossom:blossom_local@localhost:5432/blossom_baby?schema=public
REDIS_URL=redis://localhost:6379
```

Keep all remaining required local values from `apps/api/.env.example`.

## Start database and Redis

```sh
docker compose up -d postgres redis
```

## Generate Prisma client, migrate and seed

```sh
npm --prefix apps/api run prisma:generate
npm --prefix apps/api run prisma:migrate:deploy
npm --prefix apps/api run prisma:seed
```

## Start backend API and worker

Open two Terminal windows from the project root.

```sh
npm --prefix apps/api run start:dev
```

```sh
npm --prefix apps/api run start:worker
```

The API listens on `http://localhost:3000`; health is available at `http://localhost:3000/health`.

## Start frontend

In another Terminal window:

```sh
npm run dev
```

Vite prints the current local URL, normally `http://localhost:5173`.

## Full-stack Docker startup

After Docker Desktop is running, the newest integrated version can be launched with:

```sh
docker compose up --build
```

This starts Postgres, Redis, API, worker and web services using the repository Docker configuration. Stop it with:

```sh
docker compose down
```

## Validation

```sh
npm run validate
npm --prefix apps/api run validate
```
