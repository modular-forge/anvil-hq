// Claude Code PostToolUse hook: format the file Claude just edited with Prettier.
// Template: modular-forge/claude-harness, templates/node-tooling. Node runs it directly (type
// stripping), so it uses only erasable TypeScript syntax and `node:` modules.
//
// Wired from .claude/settings.json (hooks.PostToolUse, matcher Edit|Write|MultiEdit).
// Reads the hook payload (JSON) from stdin, takes tool_input.file_path and runs
// `prettier --write` on it (respects .prettierignore; unknown file types are skipped).
// Exit codes (Claude Code hooks contract):
//   0 -> nothing to report; the session continues silently.
//   2 -> Prettier could not format the file (usually a syntax error); stderr goes to Claude.
// A missing Prettier, a bad payload or a file outside the project never blocks (exit 0): a
// tooling glitch must not wedge the session. Type errors are left to `npm run typecheck`.
// Runs Prettier as `node <bin>` with shell:false, so Windows paths with spaces are safe.

import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const projectDir = process.env['CLAUDE_PROJECT_DIR'] ?? process.cwd();
const TIMEOUT_MS = 50_000;

async function readPayload(): Promise<unknown> {
  const chunks: Buffer[] = [];
  for await (const chunk of process.stdin) chunks.push(chunk as Buffer);
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function filePathOf(payload: unknown): string | null {
  if (typeof payload !== 'object' || payload === null) return null;
  const input = (payload as { tool_input?: unknown }).tool_input;
  if (typeof input !== 'object' || input === null) return null;
  const file = (input as { file_path?: unknown }).file_path;
  return typeof file === 'string' && file ? file : null;
}

/** Path of Prettier's CLI inside node_modules, read from its package.json "bin". */
function prettierBin(): string | null {
  const pkgJson = path.join(projectDir, 'node_modules', 'prettier', 'package.json');
  if (!existsSync(pkgJson)) return null;
  try {
    const { bin } = JSON.parse(readFileSync(pkgJson, 'utf8')) as {
      bin?: string | Record<string, string>;
    };
    const rel = typeof bin === 'string' ? bin : bin?.['prettier'];
    if (!rel) return null;
    const cli = path.join(projectDir, 'node_modules', 'prettier', rel);
    return existsSync(cli) ? cli : null;
  } catch {
    return null;
  }
}

const filePath = filePathOf(await readPayload());
if (!filePath) process.exit(0);

const absPath = path.resolve(projectDir, filePath);
const relPath = path.relative(projectDir, absPath).split(path.sep).join('/');
if (!relPath || relPath.startsWith('..') || path.isAbsolute(relPath)) process.exit(0);
if (!existsSync(absPath)) process.exit(0);

const cli = prettierBin();
if (!cli) process.exit(0);

const res = spawnSync(
  process.execPath,
  [cli, '--write', '--ignore-unknown', '--log-level=warn', absPath],
  { cwd: projectDir, encoding: 'utf8', timeout: TIMEOUT_MS },
);
if (res.error) process.exit(0);
if ((res.status ?? 0) !== 0) {
  const out = `${res.stdout ?? ''}${res.stderr ?? ''}`.trim();
  process.stderr.write(
    `Fix this before continuing:\n\n[prettier] could not format ${relPath}:\n${out}\n`,
  );
  process.exit(2);
}
process.exit(0);
