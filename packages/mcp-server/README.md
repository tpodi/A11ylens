# MCP Server (TypeScript)

Exposes A11yLens capabilities as Model Context Protocol tools so an LLM agent can scan pages, explain violations, and suggest fixes.

## Tools

| Tool | Input | Output |
|---|---|---|
| `scan_url` | `{ url }` | `ScanReport` (rendered via Playwright, checked with axe-core) |
| `explain_violation` | `{ ruleId, context }` | `Explanation` (schema-validated) |
| `suggest_fix` | `{ ruleId, htmlSnippet }` | `FixSuggestion` (schema-validated) |
| `get_report` | `{ id }` | `ScanReport` |

All inputs and outputs are defined in `packages/shared` and validated with zod. Invalid tool input returns a structured error, never a thrown exception.

## Design rules

- Deterministic checks happen before any LLM call.
- LLM tools validate output and fall back deterministically on failure.
- Tools are read-only except for `scan_url` creating a stored report.

## Run

```bash
pnpm --filter mcp-server dev
```
