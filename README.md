# Apertune

Self hosted music streaming service

## Structure

- `Next/` — Next.js frontend (port `10002`)
- `Elysia/` — Elysia v2 API backend (port `11002`)
- `Lib/` — Shared client types and components (`@NamelessLiberty/apertune-lib`)
- `apertune.json` — App configuration (ports, enabled targets, version, Infisical settings)

## Configuration

1. **App config (`apertune.json`):**
   - Enable/disable `next` and `elysia` targets and adjust ports (`10002` / `11002`).
   - Configure `infisical.env`, `infisical.path` (`/apertune`), and `infisical.projectId`.
2. **Environment variables (`.env.apertune`):**
   - Pull from Infisical (also regenerates `Elysia/src/env/env.ts` and `env.d.ts`):
     ```bash
     bun run infisical-get
     ```
   - Or create `.env.apertune` manually (at minimum `RATE_LIMIT_SECRET`) and run:
     ```bash
     bun run update-env
     ```
   - Push local changes back to Infisical:
     ```bash
     bun run infisical-push
     ```
3. **CI/CD (`.woodpecker.yml`):**
   - Configure repository secrets in Woodpecker: `infisical_token`, `elysia_url`, `next_url`.

## Starting & Building

- **Development (runs enabled targets with `.env.apertune` injected):**
  ```bash
  bun dev
  ```
- **Build (Next.js + Elysia AOT binary):**
  ```bash
  bun build
  ```
- **Start production build:**
  ```bash
  bun start
  ```
- **Docker Compose:**
  ```bash
  docker compose up -d --build
  ```
- **Tests & Typecheck:**
  ```bash
  bun test
  bun check-types
  ```
- **Version Bump:**
  ```bash
  bun bump <major|minor|hotfix>
  ```
