/**
 * PostCSS plugin that confines every rule in the stylesheet to the element
 * `ChatView` renders, so nothing in the package restyles the host page.
 *
 * Tailwind's output and CloudCLI's index.css target the whole document:
 * `:root` holds the color variables, `*` the border color, `body` the font.
 * Each selector is rewritten like this:
 *
 *   :root, body          .cui-root
 *   .dark, .dark .x      .cui-root.dark, .cui-root.dark .x
 *   html, #root, ...     dropped, they describe CloudCLI's page shell
 *   anything else        .cui-root <selector>
 *
 * Selectors that already name `.cui-root` are left alone. Keyframe steps are
 * skipped. `@keyframes` and `@font-face` names stay global because CSS has no
 * way to scope them.
 */
const SCOPE = '.cui-root';

/** Selectors that only make sense for CloudCLI's own page and are removed. */
const PAGE_SHELL = /^(html|#root|body\.[\w-]+|body\s.+|html\s.+|html\.[\w-]+)(\W|$)/;

function scopeSelector(selector) {
  const trimmed = selector.trim();
  if (!trimmed) return null;
  if (trimmed.includes(SCOPE)) return trimmed;

  if (trimmed === ':root' || trimmed === 'body') return SCOPE;
  if (trimmed === 'html') return null;
  if (PAGE_SHELL.test(trimmed)) return null;

  if (trimmed === '.dark') return `${SCOPE}.dark`;
  if (trimmed.startsWith('.dark ')) return `${SCOPE}${trimmed}`;
  if (trimmed.startsWith(':root.dark') ) return `${SCOPE}.dark${trimmed.slice(':root.dark'.length)}`;
  if (trimmed.startsWith(':root ')) return `${SCOPE} ${trimmed.slice(':root '.length)}`;

  return `${SCOPE} ${trimmed}`;
}

/** @type {import('postcss').PluginCreator} */
const scope = () => ({
  postcssPlugin: 'chat-ui-scope',
  OnceExit(root) {
    root.walkRules((rule) => {
      const parent = rule.parent;
      if (parent && parent.type === 'atrule' && /keyframes$/i.test(parent.name)) return;

      const scoped = rule.selectors
        .map(scopeSelector)
        .filter((selector) => selector !== null);

      if (scoped.length === 0) {
        rule.remove();
        return;
      }
      rule.selectors = scoped;
    });

    // A media or supports block left empty by the removals above.
    root.walkAtRules((atRule) => {
      if (['media', 'supports', 'layer'].includes(atRule.name) && atRule.nodes && atRule.nodes.length === 0) {
        atRule.remove();
      }
    });
  },
});
scope.postcss = true;

export default scope;
