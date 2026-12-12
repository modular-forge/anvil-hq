---
paths:
  - 'test/**/*.ts'
---

# Tests (`node:test`)

- `import { describe, it } from 'node:test'` and `import assert from 'node:assert/strict'`. No
  other test framework or assertion library.
- One test file per module (`src/store.ts` → `test/store.test.ts`), named for the behaviour:
  `it('refuses a path outside the data folder')`.
- Test behaviour through the public surface: exported functions, or the CLI run as a child
  process (`spawnSync(process.execPath, ['bin/<tool>.ts', ...args])`, no shell). Do not test
  private details.
- Deterministic and isolated: a fresh temporary folder per test (`mkdtemp(join(tmpdir(), ...))`,
  removed in `after`), no network, no real home folder or user configuration (point the tool at
  the temporary folder through its options or environment), no order dependence, fake time with
  `mock.timers` when time matters.
- Made-up data only: never copy real names, paths or records into tests.
- Works on Linux and Windows: build paths with `path.join`, compare text without assuming `\n`
  line endings where the tool writes files.
- Run one file while working: `node --test test/<file>.test.ts`. Before finishing:
  `npm run check`.
- A failing test is information: fix the code or ask; never delete, skip or weaken a test to go
  green.
