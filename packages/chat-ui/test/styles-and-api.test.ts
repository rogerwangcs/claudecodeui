import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';

import { api, unavailableResponse } from '../src/aliases/api';

const here = path.dirname(fileURLToPath(import.meta.url));
const css = readFileSync(path.join(here, '../src/styles.css'), 'utf8');

describe('scoped preflight reset', () => {
  test('resets buttons and form controls under .cui-root', () => {
    expect(css).toContain('.cui-root :where(button, input[type=\'button\']');
    expect(css).toContain('background-color: transparent');
    expect(css).toContain('.cui-root :where(button, input, optgroup, select, textarea)');
  });

  test('every reset selector starts with .cui-root', () => {
    const afterImports = css.slice(css.indexOf("katex.min.css';") + "katex.min.css';".length);
    const selectors = afterImports
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .split('}')
      .map((block) => block.split('{')[0].trim())
      .filter(Boolean)
      .flatMap((list) => list.split(/,(?![^(]*\))/).map((s) => s.trim()));
    expect(selectors.length).toBeGreaterThan(20);
    for (const selector of selectors) {
      expect(selector.startsWith('.cui-root'), selector).toBe(true);
    }
  });
});

describe('api stub commands.execute', () => {
  test('resolves to a 501 Response with a readable top-level message', async () => {
    const response = await api.commands.execute({ commandName: '/x' });
    expect(response).toBeInstanceOf(Response);
    expect(response.ok).toBe(false);
    expect(response.status).toBe(501);
    const body = await response.json();
    expect(body.message).toBe('Slash commands are not available in this chat.');
    expect(typeof (body.message || body.error)).toBe('string');
  });

  test('the generic unavailable response also carries a string message', async () => {
    const body = await unavailableResponse().json();
    expect(typeof body.message).toBe('string');
  });
});
