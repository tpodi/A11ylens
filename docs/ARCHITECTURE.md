# Architecture

## Context

A11yLens has four runtime parts: a browser extension, a backend API, an MCP server, and an evaluation harness. Shared schemas in `packages/shared` define the contract between them.

## Components

```mermaid
flowchart TB
  subgraph Client
    SP[Side panel] --- CS[Content script / axe-core]
    SW[Service worker]
  end
  SP --> SW --> CS
  SP -->|ScanReport| API[Backend API]
  API --> DB[(Report store)]
  API --> LLM[LLM provider]
  MCP[MCP server] --> API
  Agent[LLM agent] -->|tools| MCP
  EV[Eval runner] --> MCP
  EV --> API
```

| Component | Responsibility | Must not |
|---|---|---|
| Extension | Scan active tab, render overlay, export report | Request broad permissions; call LLM directly |
| Backend | Store reports, generate HTML, proxy LLM with validation/fallback | Trust LLM output unvalidated |
| MCP server | Expose scan/explain/fix as tools | Accept credentials as tool input |
| Shared | Schemas and types | Depend on any app package |
| Evals | Measure detection and explanation quality | Run against non-fixture data |

## Scan flow

1. User opens side panel on a tab.
2. Side panel messages the service worker, which messages the content script.
3. Content script runs axe-core and returns `Violation[]`.
4. Side panel renders results and (optionally) posts a `ScanReport` to the backend.

## LLM boundary

The LLM is **advisory only**. It never determines whether a violation exists. Its outputs are:

- validated against zod schemas
- retried once on invalid output
- replaced by a deterministic template on second failure

The boundary is deliberate: deterministic = source of truth, probabilistic = explanation layer.

## Trust boundaries

- **Page ↔ extension:** content script runs in page context; overlay isolated in a shadow root.
- **Extension ↔ backend:** report data leaves the browser only on explicit export/share.
- **Backend ↔ LLM:** only violation metadata and HTML snippets are sent; no credentials, no full page HTML unless explicitly required and documented.

## Failure modes

| Failure | Behavior |
|---|---|
| axe-core injection fails | Side panel shows an error; no report created |
| Backend unavailable | Extension keeps the report locally; export still works |
| LLM timeout/invalid output | One retry, then deterministic fallback; fallback flag logged |
| `scan_url` targets private address | Blocked by allowlist/blocklist policy |

## Eval harness

The eval runner calls the same `scan_url` path the MCP server uses, compares results to `evals/dataset.json`, and reports precision/recall plus schema-pass and fallback rates.

## Open questions

- Retention policy for stored reports
- Whether the backend should ever receive full page HTML
