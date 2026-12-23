# Project: A11yLens
## Stack
- Extension: React 18 + TypeScript, Manifest V3, Vite
- Backend: Node.js 22 + Fastify + TypeScript, SQLite (dev) / Postgres (prod)
- MCP server: TypeScript, @modelcontextprotocol/sdk
- Tests: Vitest (unit), Playwright (e2e)
- Package manager: pnpm

## Architecture rules
- Deterministic accessibility checks (axe-core/WCAG) NEVER call an LLM.
- LLM outputs MUST be schema-validated (zod) before use; reject invalid output.
- No secrets in code; use .env.example and document required vars.
- Keep extension, backend, mcp-server as separate pnpm workspaces.
- Every new endpoint/tool needs a test and a README entry.

## Workflow rules
- Work in vertical slices: one feature end-to-end (UI + API + test) per session.
- Before implementing, propose a plan and wait for approval.
- Run `pnpm test` after every change; never leave the tree red.
- Prefer small PRs; summarize decisions in the PR description.
- Use Conventional Commits (`type(scope): description`, e.g. `feat(backend): add scan endpoint`); we have no task IDs, so never include one.
- Do not invent product requirements; if the spec is ambiguous, ask.

## Do NOT
- Do not copy code or prompts from any employer.
- Do not add telemetry or external calls not in the spec.
- Do not add features beyond the current milestone.
