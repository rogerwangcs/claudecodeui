import autoprefixer from 'autoprefixer';
import postcssImport from 'postcss-import';
import tailwindcss from 'tailwindcss';

import scope from './postcss-scope.js';
import woff2Only from './postcss-woff2-only.js';

// Order matters: imports are inlined first so Tailwind sees CloudCLI's index.css,
// and the scope pass runs last, over everything Tailwind generated.
export default {
  plugins: [
    postcssImport(),
    woff2Only(),
    tailwindcss('./tailwind.config.js'),
    autoprefixer(),
    scope(),
  ],
};
