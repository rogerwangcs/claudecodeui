import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

import { chatUiAliases, packageRoot, resolveUpstreamFromPackage } from './vite.shared';

// Same aliases and resolution as the library build, so the test renders what
// the build ships. React comes from this package's devDependencies (19), and
// every CloudCLI file is inlined so it resolves that one copy too.
export default defineConfig({
  root: packageRoot,
  plugins: [resolveUpstreamFromPackage(), react()],
  resolve: {
    alias: chatUiAliases,
  },
  define: {
    __APP_VERSION__: JSON.stringify('0.0.0-test'),
  },
  server: {
    fs: { allow: [path.resolve(packageRoot, '../..')] },
  },
  css: {
    // The test asserts on markup. The stylesheet is checked by the build.
    postcss: { plugins: [] },
  },
  test: {
    environment: 'jsdom',
    include: ['test/**/*.test.ts', 'test/**/*.test.tsx'],
    setupFiles: ['./test/setup.ts'],
    restoreMocks: true,
    server: {
      deps: {
        // Without this, node_modules code is loaded by Node and a library such
        // as react-i18next could resolve a different React than the one the
        // test renders with.
        inline: [/.*/],
      },
    },
  },
});
