---
paths:
  - 'bin/**'
  - 'src/**'
  - 'scripts/**'
  - 'test/**'
  - 'plugin/**'
  - 'templates/**'
---

# Project structure

Where code goes and what may import what. The tree is in CLAUDE.md, "Project structure", and
how the code works is in `docs/architecture.md`.

- **`bin/anvil.ts`**: thin entry point. It passes `process.argv` to `src/cli.ts`, prints the
  result or the error and sets the exit code. No logic of its own.
- **`src/`**: one module per concern. Pure logic (header parsing, rules, schema validation,
  formatting) stays apart from I/O (files, git, the server) so it can be tested without touching
  the disk. No import cycles; `src/` never imports from `bin/`, `scripts/`, `test/` or `ui/`.
  Every change to data goes through `src/store.ts`, `src/projects.ts` or `src/maintenance.ts`,
  which validate before writing and commit only the touched paths (`src/git.ts`).
- **`src/server/`**: `anvil serve`. It reuses the same store and validation as the CLI and never
  writes by other means.
- **`test/`**: one `<module>.test.ts` per module in `src/`, plus shared helpers in
  `test/support.ts` and `test/server-support.ts`. Fixtures are made up or come from `examples/`.
- **`scripts/`**: maintenance scripts for the repository (the leak check). Run with `node`,
  never imported by `src/`.
- **`plugin/`**: the Claude Code plugin. Its scripts call the `anvil` CLI; they never read or
  write the data space themselves.
- **`templates/`**: built-in starting items per project kind, generic and public.
- **`ui/`** and **`ui-dist/`**: the board's Angular sources and their committed build. The board
  talks to `anvil serve` only.
- The data format is a public contract: `docs/format.md`, `schema/*.schema.json` and
  `examples/` change together (CLAUDE.md, "Design rules").
- Before creating a top-level folder that is not in this list, stop and ask; the structure is a
  decision of the project, recorded in OpenSpec.
