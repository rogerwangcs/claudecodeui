/**
 * PostCSS plugin that trims each `@font-face` source list to its woff2 file.
 *
 * KaTeX's stylesheet lists woff2, woff and ttf for every font. Every browser
 * that can run the chat reads woff2, so the other two only triple the number
 * of files in `dist/`. The kept URL also gets Vite's `?no-inline` marker: a
 * library build otherwise base64-encodes every font into the stylesheet.
 */
/** @type {import('postcss').PluginCreator} */
const woff2Only = () => ({
  postcssPlugin: 'chat-ui-woff2-only',
  Once(root) {
    root.walkAtRules('font-face', (atRule) => {
      atRule.walkDecls('src', (declaration) => {
        const sources = declaration.value.split(/,(?![^(]*\))/).map((source) => source.trim());
        const woff2 = sources.filter((source) => /format\(["']?woff2["']?\)/.test(source));
        if (woff2.length > 0) {
          // Vite inlines every asset in library mode unless the URL opts out.
          declaration.value = woff2
            .map((source) => source.replace(/(\.woff2)(["']?\))/, '$1?no-inline$2'))
            .join(', ');
        }
      });
    });
  },
});
woff2Only.postcss = true;

export default woff2Only;
