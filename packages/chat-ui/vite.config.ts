import path from 'node:path';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import { defineConfig } from 'vite';

import { chatUiAliases, packageRoot, resolveUpstreamFromPackage } from './vite.shared';

// Library build: ES modules, one CSS file, declarations, React external.
// Every other dependency is bundled, so the host installs nothing but React.
export default defineConfig({
  root: packageRoot,
  // Relative asset URLs. The default '/' puts url(/assets/KaTeX_*.woff2) in the
  // stylesheet, which the host's bundler leaves alone and which 404s under a basePath.
  base: './',
  plugins: [
    resolveUpstreamFromPackage(),
    react(),
    dts({
      tsconfigPath: path.join(packageRoot, 'tsconfig.json'),
      include: [path.join(packageRoot, 'src')],
      entryRoot: path.join(packageRoot, 'src'),
      rollupTypes: true,
      // The sources are CloudCLI's. A type error in one of them is not this build's to fail on.
      logLevel: 'error',
      compilerOptions: { noCheck: true },
    }),
  ],
  resolve: {
    alias: chatUiAliases,
  },
  define: {
    // Read by CloudCLI's version check, which the chat never reaches.
    __APP_VERSION__: JSON.stringify('0.0.0-chat-ui'),
  },
  server: {
    fs: { allow: [path.resolve(packageRoot, '../..')] },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    cssCodeSplit: false,
    sourcemap: false,
    chunkSizeWarningLimit: 4000,
    // Library mode inlines every asset by default. The KaTeX fonts would put
    // about a megabyte of base64 into the stylesheet, so they stay files.
    assetsInlineLimit: () => false,
    lib: {
      entry: path.join(packageRoot, 'src/index.ts'),
      formats: ['es'],
      fileName: () => 'index.js',
      cssFileName: 'chat-ui',
    },
    rollupOptions: {
      // React and React DOM come from the host. Nothing else is external.
      external: [/^react$/, /^react\/.*/, /^react-dom$/, /^react-dom\/.*/],
      output: {
        chunkFileNames: 'chunks/[name]-[hash].js',
        // The stylesheet sits at a fixed path, which package.json exports as ./style.css.
        assetFileNames: (asset) => (
          asset.names.some((name) => name.endsWith('.css'))
            ? 'chat-ui.css'
            : 'assets/[name]-[hash][extname]'
        ),
      },
    },
  },
});
