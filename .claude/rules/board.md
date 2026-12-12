---
paths:
  - 'ui/**'
---

# Board (`ui/`)

- Angular 22 conventions: standalone components, `OnPush`, signals for state (`signal`,
  `computed`, `input()`, `output()`), `inject()`, built-in control flow, lazy routes. File names
  without suffixes (`sidebar.ts`, `sidebar.html`, `sidebar.scss`, `sidebar.spec.ts`), selector
  prefix `anv`.
- Colours, type and radii come from the CSS custom properties in `ui/src/styles.scss` (the
  approved design's tokens, dark and light). No raw colours in component styles.
- Accessibility is part of correctness: semantic HTML, labelled controls, visible focus, no
  meaning by colour alone, `prefers-reduced-motion` respected. ESLint's template accessibility
  rules stay on.
- The board talks to the local server only. The token goes in the `X-Anvil-Token` header, never
  in a URL; the change feed is read with `fetch`, not `EventSource`.
- Unit tests: Vitest through `ng test`, one spec next to each file, behaviour through the
  rendered DOM and public methods. End-to-end tests in `ui/e2e/` use the made-up examples only.
- `ui/eslint.config.ts` is loaded with Node's type stripping
  (`--flag unstable_native_nodejs_ts_config` in `npm run lint`), so no `jiti`. Keep the flag.
- The root Prettier does not format `ui/` (`.prettierignore`): the board keeps its own tooling.
- Known advisory: `npm audit` reports `minimatch` < 11.0.1 (moderate, a denial of service from
  crafted glob patterns) through `eslint` and `typescript-eslint`. Dev-only, and the lint globs
  are our own. Npm's only fix is a forced major downgrade, which is not allowed: wait for those
  packages to update, then pick versions at least 7 days old.
- Definition of done when `ui/` changes: `npm run check` and `npm run e2e` inside `ui/`, and the
  rebuilt `ui-dist/` committed with the sources (CI fails when it does not match).
