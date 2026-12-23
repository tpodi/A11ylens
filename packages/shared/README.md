# Shared Schemas and Types

Single source of truth for data shapes used by the extension, backend, MCP server, and evals. All schemas are zod; TypeScript types are inferred from them.

## Schemas (planned)

- `Violation` — rule id, severity, help text, affected selector, WCAG tags
- `ScanReport` — url, timestamp, violations, summary counts
- `Explanation` — per-violation plain-language explanation
- `FixSuggestion` — suggested change with rationale
- MCP tool input/output schemas

## Rules

- No runtime dependencies beyond zod.
- No imports from `apps/*` or `packages/mcp-server`.
- Breaking a schema means bumping every consumer in the same PR.

## Usage

```ts
import { ScanReportSchema, type ScanReport } from "@a11ylens/shared";
```
