// Type-checks the package and the CloudCLI files it compiles, and fails on any
// error that is not a known one.
//
// CloudCLI is written against the React 18 types. This package installs the
// React 19 types, where `useRef<T>(null)` is a `RefObject<T | null>`, so passing
// that ref to a prop declared `RefObject<T>` is an error in CloudCLI's own
// files. It is a difference between the two type packages and changes nothing at
// runtime, so it is listed here instead of patching CloudCLI.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const result = spawnSync('npx', ['tsc', '--noEmit', '-p', 'tsconfig.json', '--pretty', 'false'], {
  cwd: root,
  encoding: 'utf8',
});

const lines = `${result.stdout}${result.stderr}`.split('\n').filter((line) => /error TS\d+/.test(line));
const isKnown = (line) =>
  line.startsWith('../../src/')
  && /TS2322: Type 'RefObject<(HTMLTextAreaElement|HTMLDivElement) \| null>' is not assignable to type 'RefObject<(HTMLTextAreaElement|HTMLDivElement)>'/.test(line);

const known = lines.filter(isKnown);
const unknown = lines.filter((line) => !isKnown(line));

if (unknown.length > 0) {
  console.error(unknown.join('\n'));
  console.error(`\n${unknown.length} type error(s) in the package or in CloudCLI files beyond the known React 18/19 ref typing.`);
  process.exit(1);
}
console.log(`Type check passed. ${known.length} known React 18/19 RefObject typing error(s) in CloudCLI files were ignored.`);
