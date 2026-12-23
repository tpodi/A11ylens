# A11yLens

Open-source accessibility toolkit: a Manifest V3 browser extension that scans the current page for WCAG 2.2 A/AA violations, a backend for shareable reports, and an MCP server that lets LLM agents run scans, explain violations, and suggest fixes.

> Status: work in progress. See `docs/ARCHITECTURE.md` for the design and `docs/DECISIONS.md` for trade-offs.

## Why

Most accessibility tools stop at a raw rule dump. A11yLens keeps **deterministic WCAG checks** (axe-core) separate from **LLM-assisted explanations and fix suggestions**, and evaluates both independently. The goal is a report a developer can act on without trusting the model blindly.

## Architecture (high level)

```mermaid
flowchart LR
  subgraph Browser
    SP[Side panel\nReact] -->|message| CS[Content script\naxe-core]
    CS -->|Violation[]| SP
  end
  SP -->|ScanReport| API[Backend\nFastify]
  API --> DB[(SQLite/Postgres)]
  API -->|explain/fix| LLM[LLM provider]
  MCP[MCP server] --> API
  Agent[LLM agent / Claude] -->|MCP tools| MCP
```

## Repo layout

| Path | Purpose |
|---|---|
| `apps/extension` | React + TypeScript MV3 extension |
| `apps/backend` | Fastify + TypeScript API and report store |
| `packages/mcp-server` | MCP tools: `scan_url`, `explain_violation`, `suggest_fix`, `get_report` |
| `packages/shared` | zod schemas and shared types |
| `evals/` | Fixture pages, expected violations, eval runner |

## Quick start

```bash
pnpm install
pnpm --filter @a11ylens/shared build
pnpm --filter @a11ylens/extension dev      # then load apps/extension/dist as an unpacked extension
pnpm -r test
```

Backend, MCP server, and evals commands land in their respective weeks.

## Key decisions

- Deterministic accessibility checks never call an LLM.
- All LLM outputs are schema-validated; on invalid output, one retry, then a deterministic fallback.
- Extension requests the minimum permissions needed to scan the active tab.
- No telemetry.

Full log in `docs/DECISIONS.md`.

## Limitations

- Rule coverage is the axe-core WCAG 2.2 A/AA subset, not the full spec.
- LLM explanations are advisory and may be wrong; the report always includes the raw rule data.
- Evals use a small hand-built fixture set, not a representative sample of the web.

## License

MIT.
