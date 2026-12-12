---
paths:
  - '.github/**'
---

# CI and GitHub configuration

Changing these files needs the user's OK first (CLAUDE.md, ground rules).

- Pin every third-party action to a full commit SHA, with the version in a comment
  (`uses: actions/checkout@<sha> # v5.0.0`). Never a branch or a moving tag.
- Set `permissions:` at the top of each workflow to the minimum (usually `contents: read`) and
  widen it only in the job that needs more.
- Never `pull_request_target` or `workflow_run` with a checkout of the pull request's code.
- Secrets only through `secrets.*`, passed as environment variables to the step that needs them;
  never echoed, never written to files or artefacts, never in `run:` lines that interpolate
  `${{ }}` untrusted input (use an environment variable instead).
- Install with `npm ci`, never `npm install`, and keep the install-script protection of `.npmrc`.
- Deployment steps run only on `main` after the checks pass.
