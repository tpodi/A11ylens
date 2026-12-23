# Fixture Pages

Static HTML pages with known accessibility violations, used by the eval runner and Playwright tests.

## Adding a page

1. Add `evals/pages/<name>.html` containing the violation(s).
2. Add an entry to `evals/dataset.json` listing the expected rule ids.
3. Run `pnpm evals` and confirm the expected violations fire.

## Conventions

- One deliberate violation per rule where possible.
- Comment each intentional violation in the HTML: `<!-- expected: image-alt -->`.
- Keep pages small and self-contained; no external assets.
- Do not include real user data or third-party content.

## Coverage goals

Aim for at least one fixture per rule in the supported WCAG 2.2 A/AA subset, plus a small number of clean pages to check for false positives.
