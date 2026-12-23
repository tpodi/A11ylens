# Extension (React + TypeScript, Manifest V3)

Scans the active page with axe-core and renders violations in a side panel, with an in-page overlay that highlights offending elements.

## Responsibilities

- Request a scan of the active tab from the side panel.
- Run axe-core in the content script and return `Violation[]` (see `packages/shared`).
- Render violations grouped by severity; highlight elements in-page.
- Export the last scan as a `ScanReport` JSON.

## Permissions (and why)

| Permission | Why it is needed |
|---|---|
| `activeTab` | Scan only the tab the user explicitly opens the panel on. |
| `scripting` | Inject the content script and overlay. |
| `storage` | Persist the last scan locally for export. |

No host permissions beyond the active tab. Any addition must be justified in `docs/DECISIONS.md`.

## Message flow

`side panel -> service worker -> content script -> axe-core -> Violation[]`

Details in `docs/ARCHITECTURE.md`.

## Develop

```bash
pnpm --filter extension dev     # watch build
# then load apps/extension/dist as an unpacked extension
```
