# Backend (Fastify + TypeScript)

Stores `ScanReport`s, generates shareable HTML reports, and proxies LLM calls for violation explanations and fix suggestions with schema validation and deterministic fallback.

## Endpoints

| Method | Path | Purpose |
|---|---|---|
| `POST` | `/scans` | Store a `ScanReport`; returns `{ id }` |
| `GET` | `/scans/:id` | Fetch a stored report |
| `POST` | `/scans/:id/explain` | LLM explanation for violations (validated, with fallback) |
| `GET` | `/reports/:id` | Shareable HTML report |

## Guardrails

- Request size cap and per-IP rate limit on write and LLM endpoints.
- LLM response validated against the `Explanation` zod schema.
- On invalid output: one retry, then a deterministic template fallback.
- Every LLM call logs model, latency, and whether fallback was used.

## Configuration

Copy `.env.example` to `.env` and set:

- `DATABASE_URL` — connection string for the report store (SQLite path in dev, Postgres URL in prod)
- `LLM_PROVIDER` — LLM provider identifier (e.g. `anthropic`)
- `LLM_API_KEY` — API key for the LLM provider
- `PORT` — HTTP port (default `3000`)

No secrets are committed; `.env.example` lists keys with empty values.

## Develop

```bash
pnpm --filter backend dev
pnpm --filter backend test
```
