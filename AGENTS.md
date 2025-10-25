# Recruit OS — Agent Brief

## Core Commands
- Install deps: `pnpm install`
- Type check: `pnpm check`
- Test: `pnpm test`
- Start API (dev): `pnpm --filter @recruit/api dev`
- Start Web (dev): `pnpm --filter @recruit/web dev`
- Start both: `pnpm dev`
- Build all: `pnpm build`

## Layout
- Frontend: `apps/web` (Next.js)
- Backend: `apps/api` (Fastify)
- Tests: `tests/`
- Shared TS config: `tsconfig.base.json`

## API rules
- Base path `/api/v1/*`
- JSON shape: `{ ok: boolean, data?: any, error?: string }`

## Gotchas
- Add new packages to `pnpm-workspace.yaml`.
- Don't commit secrets. Use `.env` and see `.env.example`.