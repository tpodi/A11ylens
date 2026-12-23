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
    CS -->|"Violation[]"| SP
  end
  SP -->|ScanReport| API[Backend\nFastify]
  API --> DB[(SQLite/Postgres)]
  API -->|explain/fix| LLM[LLM provider]
  MCP[MCP server] --> API
  Agent[LLM agent / Claude] -->|MCP tools| MCP
```
