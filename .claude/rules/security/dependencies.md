---
paths:
  - 'package.json'
  - 'package-lock.json'
  - '.npmrc'
---

# Dependencies (supply chain)

- Ask before adding or upgrading any package; prefer what the platform and the framework already
  provide. Say why it is needed and what it costs (size, install scripts, maintainers).
- Never install a version published less than 7 days ago (`npm view <pkg> time --json`). Pin
  exact versions for new tooling; never use `@latest` in commands or config.
- `.npmrc` blocks install scripts (`strict-allow-scripts` or `ignore-scripts`). If an install
  fails or a package does not work because of that, stop and tell the user; never approve install
  scripts yourself and never loosen `.npmrc`.
- Never run `npm audit fix --force`. Report advisories with the affected path instead.
- Change `package.json` with `npm install`/`npm uninstall`, never by hand, so the lock file stays
  in step. Commit both files together.
