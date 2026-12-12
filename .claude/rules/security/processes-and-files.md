---
paths:
  - 'bin/**'
  - 'src/**'
  - 'scripts/**'
---

# Processes, files and input

A command-line tool runs with the user's permissions on their machine: treat every argument,
file, environment variable and network response as untrusted.

- Child processes with `execFile` or `spawn`, `shell: false`, a fixed program and an argument
  array. Never build a command string from input. For git and similar tools, put `--` before
  paths that come from input.
- Paths from input: resolve them (`path.resolve`) and check they stay inside the folder the tool
  works on before reading or writing (`path.relative` must not start with `..`). Never write
  outside that folder or follow a symlink out of it.
- Writes that must not leave a half-written file: write to a temporary file in the same folder,
  then rename it.
- Never print or log secrets, tokens or whole environment objects. Error messages name the file
  or option, not its sensitive contents.
- Network access only if it is the tool's purpose: HTTPS, a timeout on every request, and
  responses validated before use. A local server binds to `127.0.0.1`, never `0.0.0.0`.
- No `eval`, `new Function`, `vm` or dynamic `import()` of anything that comes from input.
- Parse JSON and other formats from input into `unknown` and validate the shape before using it.
