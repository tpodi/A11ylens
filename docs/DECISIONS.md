# Decision Log

Short, durable decisions with context and consequences. One entry per decision. Append-only; supersede rather than delete.

## Template

### YYYY-MM-DD — Title
**Status:** accepted | superseded by …
**Context:** what problem forced a choice
**Decision:** what we chose
**Alternatives:** what we rejected and why
**Consequences:** what becomes easier/harder

---

### 2026-12-23 — Deterministic checks never call an LLM
**Status:** accepted
**Context:** Accessibility findings must be reproducible and explainable.
**Decision:** axe-core/WCAG checks run first and alone; LLM is used only to explain and suggest fixes.
**Alternatives:** LLM-first scanning (rejected: non-deterministic, unauditable).
**Consequences:** Reports always contain raw rule data even when the LLM is unavailable or wrong.

### 2026-12-23 — LLM outputs are schema-validated with deterministic fallback
**Status:** accepted
**Context:** Model output can be malformed or wrong.
**Decision:** Validate against zod; retry once; on second failure use a deterministic template. Log model, latency, fallback flag.
**Alternatives:** Retry indefinitely (rejected: latency/cost), no validation (rejected: breaks reports).
**Consequences:** Reports never fail because of the model; fallback rate becomes a tracked metric.

### 2026-12-23 — Minimum extension permissions
**Status:** accepted
**Context:** Browser extensions are a trust surface.
**Decision:** Only `activeTab`, `scripting`, `storage`. No broad host permissions.
**Consequences:** Scanning requires an explicit user action; adding a permission requires a new entry here.

### 2026-12-23 — Monorepo with pnpm workspaces
**Status:** accepted
**Context:** Extension, backend, MCP server, and shared schemas must stay in sync.
**Decision:** pnpm workspaces; `packages/shared` is the only cross-cutting dependency.
**Consequences:** Schema changes require updating all consumers in one PR.

### 2026-12-23 — SQLite in dev, Postgres in prod
**Status:** accepted
**Context:** Local setup should be zero-config; deployment needs concurrency.
**Decision:** SQLite for development, Postgres for deployed environments behind the same repository interface.
**Consequences:** Repository layer must avoid SQLite-only SQL.

### 2026-12-23 — No employer code or prompts
**Status:** accepted
**Context:** Project is public and personal.
**Decision:** Clean-room implementation; no code, prompts, or internal details from any employer.
**Consequences:** Nothing from work can be referenced in issues, commits, or the README.

### 2026-12-23 — Evals are a release gate
**Status:** accepted
**Context:** Quality claims need evidence.
**Decision:** `pnpm evals` must pass before merging changes to the scan, explain, or fix paths.
**Consequences:** PRs that change LLM behavior include updated eval numbers.

### 2026-12-24 — Evals gate dormant until the evals package exists
**Status:** accepted
**Context:** The root `evals` script pointed at `@a11ylens/evals`, which has no package.json yet. `pnpm --filter` with no matches exits 0, so `pnpm evals` returned green having run nothing — contradicting the "Evals are a release gate" decision above.
**Decision:** Remove the `evals` script from root until `@a11ylens/evals` and `run-evals.ts` land. Re-add in Week 4 when the evals package exists.
**Consequences:** `pnpm evals` now fails loudly ("command not found") rather than silently passing. No code path claims evals ran when they did not.
---

## Open decisions (fill as you go)

- Report retention period and deletion policy
- Allowlist/blocklist policy for `scan_url` outbound requests
- Whether `suggest_fix` ever returns patches or only descriptions
