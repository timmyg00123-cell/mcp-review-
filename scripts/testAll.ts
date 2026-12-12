import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Test census: runs every `tests/*.test.ts` file individually with tsx and
 * prints a file / pass-fail / first-failing-line table. Exits non-zero if any
 * file fails. Files are passed to tsx as argv entries (no shell interpolation).
 */
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const testsDir = path.join(repoRoot, 'tests');
const tsxCli = path.join(repoRoot, 'node_modules', 'tsx', 'dist', 'cli.mjs');

if (!fs.existsSync(tsxCli)) {
  console.error(`tsx CLI not found at ${tsxCli}; run npm install first.`);
  process.exit(2);
}

const files = fs
  .readdirSync(testsDir)
  .filter((f) => f.endsWith('.test.ts'))
  .sort((a, b) => a.localeCompare(b));

const PER_FILE_TIMEOUT_MS = 180_000;

function firstFailingLine(output: string): string {
  const lines = output.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const match = lines.find((l) =>
    /AssertionError|ERR_|\bError:|FAIL|failed|expected|Cannot find|is not a function|is not defined/i.test(l),
  );
  const line = match ?? lines[0] ?? '(no output)';
  return line.length > 180 ? `${line.slice(0, 180)}...` : line;
}

const width = Math.max('file'.length, ...files.map((f) => f.length));
console.log(`${'file'.padEnd(width)}  result  first failing line`);
console.log(`${'-'.repeat(width)}  ------  ------------------`);

let failures = 0;
for (const file of files) {
  const filePath = path.join(testsDir, file);
  const result = spawnSync(process.execPath, [tsxCli, filePath], {
    cwd: repoRoot,
    encoding: 'utf8',
    maxBuffer: 20 * 1024 * 1024,
    timeout: PER_FILE_TIMEOUT_MS,
  });
  const output = `${result.stdout ?? ''}\n${result.stderr ?? ''}`;
  const passed = result.status === 0;
  if (passed) {
    console.log(`${file.padEnd(width)}  PASS`);
  } else {
    failures += 1;
    const detail =
      result.error && (result.error as NodeJS.ErrnoException).code === 'ETIMEDOUT'
        ? `timed out after ${PER_FILE_TIMEOUT_MS}ms`
        : result.error
          ? String(result.error.message ?? result.error)
          : firstFailingLine(output);
    console.log(`${file.padEnd(width)}  FAIL  ${detail}`);
  }
}

console.log('-'.repeat(width + 40));
console.log(`${files.length - failures}/${files.length} passed, ${failures} failed.`);

process.exit(failures > 0 ? 1 : 0);
