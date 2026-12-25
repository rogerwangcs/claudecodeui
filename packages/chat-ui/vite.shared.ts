import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Alias, Plugin } from 'vite';

const here = path.dirname(fileURLToPath(import.meta.url));

/** The package folder. */
export const packageRoot = here;

/** CloudCLI's own `src/`, two levels up. Every `@/...` import resolves here. */
export const upstreamSrc = path.resolve(here, '../../src');

const fromPackage = (file: string) => path.resolve(here, 'src/aliases', file);

/**
 * The CloudCLI import paths this package replaces, in order. Exact matches
 * only, so `@/shared/apiSomething` still resolves to CloudCLI's file. The last
 * entry maps every other `@/` import to CloudCLI's real files.
 *
 * `ThemeContext` is not one of the six the design lists. See the README.
 */
export const chatUiAliases: Alias[] = [
  { find: /^@\/shared\/api$/, replacement: fromPackage('api.ts') },
  { find: /^@\/shared\/context\/WebSocketContext$/, replacement: fromPackage('websocket-context.tsx') },
  { find: /^@\/modules\/task-master$/, replacement: fromPackage('task-master.tsx') },
  { find: /^@\/modules\/command-palette$/, replacement: fromPackage('command-palette.ts') },
  { find: /^@\/modules\/plugins$/, replacement: fromPackage('plugins.tsx') },
  { find: /^@\/modules\/code-editor$/, replacement: fromPackage('code-editor.ts') },
  { find: /^@\/shared\/context\/ThemeContext$/, replacement: fromPackage('theme-context.tsx') },
  { find: /^@\//, replacement: `${upstreamSrc}/` },
];

const isUpstreamFile = (file: string | undefined) =>
  Boolean(file) && file!.startsWith(upstreamSrc + path.sep);

const isBareSpecifier = (id: string) =>
  !id.startsWith('.') && !id.startsWith('/') && !id.startsWith('\0') && !path.isAbsolute(id);

/**
 * Two resolution rules for files that live in CloudCLI's `src/`, which sits
 * outside this package:
 *
 * 1. A bare import (`react-markdown`, `lucide-react`) resolves from this
 *    package's `node_modules`, not from wherever the file is. That makes one
 *    copy of every dependency, and React 19 for the test, and means the build
 *    does not need CloudCLI's own `npm install`.
 * 2. `react-dom` resolves to the shim that redirects portals. See
 *    `src/aliases/react-dom.ts`.
 */
export function resolveUpstreamFromPackage(): Plugin {
  const entry = path.join(here, 'src/index.ts');
  const reactDomShim = path.join(here, 'src/aliases/react-dom.ts');
  return {
    name: 'chat-ui:resolve-upstream-from-package',
    enforce: 'pre',
    async resolveId(id, importer, options) {
      if (!isUpstreamFile(importer) || !isBareSpecifier(id)) return null;
      if (id === 'react-dom') return reactDomShim;
      const resolved = await this.resolve(id, entry, { ...options, skipSelf: true });
      return resolved;
    },
  };
}
