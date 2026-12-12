---
paths:
  - '**/*.ts'
---

# TypeScript (run by Node through type stripping)

Node removes the types and runs the file as is, so the code must be valid once the types are
gone. `tsconfig.json` (`erasableSyntaxOnly`, `verbatimModuleSyntax`, `strict`) enforces most of
this; these rules are the project's own choices.

- Only syntax Node can strip: no `enum`, `namespace`, parameter properties, decorators or
  `import x = require()`. Use union types and `as const` objects instead of enums.
- Relative imports carry the `.ts` extension (`./store.ts`); type-only imports use `import type`.
  Built-in modules with the `node:` prefix (`node:fs/promises`, `node:path`).
- ES modules only: no `require`, no `__dirname` (use `import.meta.dirname` and
  `import.meta.filename`).
- No `any`. Values from outside (arguments, files, environment, JSON) are `unknown` until a
  validator narrows them; no casts to skip the check. No non-null `!` without a comment saying
  why it holds.
- Errors: throw `Error` subclasses with a clear message for the user; the entry point turns them
  into an exit code and one line on stderr. Never swallow an error silently.
- Prefer the platform: `node:util` `parseArgs` for arguments, `node:test` for tests,
  `fetch` for HTTP, `structuredClone`, `AbortSignal.timeout`. Check that the API exists in the
  Node version of `engines`.
- Follow the patterns already in `src/`: read two or three similar modules before writing a new
  one.
