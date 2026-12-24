import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';

import { api, unavailableResponse } from '../src/aliases/api';
import { registerRuntime } from '../src/runtime';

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

describe('api token usage from the adapter', () => {
  const SID = 'sess-2';
  const usage = { used: 1234, total: 160000, inputTokens: 1000, outputTokens: 234 };
  let off: () => void;

  beforeEach(() => {
    const adapter = {
      loadMessages: async () => ({ messages: [], total: 0, hasMore: false, tokenUsage: usage }),
    };
    off = registerRuntime({ adapter: adapter as never, sessionId: SID, pendingUploads: new Map() });
  });
  afterEach(() => off());

  test('a history page carries the usage so the counter follows each turn', async () => {
    const body = await (await api.providers.sessionMessages(SID, { limit: 20, offset: 0 })).json();
    expect(body.data.tokenUsage).toEqual(usage);
  });

  test('the first value of the counter is the newest page usage', async () => {
    const body = await (await api.providers.sessionTokenUsage(SID)).json();
    expect(body).toEqual({ success: true, data: usage });
  });

  test('a session whose adapter reports none leaves the counter empty', async () => {
    off();
    off = registerRuntime({
      adapter: { loadMessages: async () => ({ messages: [], total: 0, hasMore: false }) } as never,
      sessionId: SID,
      pendingUploads: new Map(),
    });
    expect((await (await api.providers.sessionTokenUsage(SID)).json()).data).toBeNull();
    expect('tokenUsage' in (await (await api.providers.sessionMessages(SID)).json()).data).toBe(false);
  });
});

describe('api commands and skills from the adapter', () => {
  const SID = 'sess-1';
  const calls: unknown[] = [];
  const adapter = {
    listCommands: async (sessionId: string) => {
      calls.push(['list', sessionId]);
      return {
        commands: [{ name: '/ship', description: 'Ship it', namespace: 'user', path: '/c/ship.md' }],
        skills: [{ name: 'review', command: '/review', description: 'Review', scope: 'user', sourcePath: '/s/review/SKILL.md' }],
      };
    },
    expandCommand: async (sessionId: string, command: { name: string; args: string[]; rawArgs: string }) => {
      calls.push(['expand', sessionId, command]);
      if (command.name === '/boom') throw new Error('no such command');
      return { content: `ran ${command.name} ${command.rawArgs}`, hasBashCommands: true };
    },
  };
  let off: () => void;

  beforeEach(() => {
    calls.length = 0;
    off = registerRuntime({ adapter: adapter as never, sessionId: SID, pendingUploads: new Map() });
  });
  afterEach(() => off());

  test('the menu lists the adapter commands as custom ones and has no built-in ones', async () => {
    const body = await (await api.commands.list('/')).json();
    expect(body.builtIn).toEqual([]);
    expect(body.custom).toEqual([{ name: '/ship', description: 'Ship it', namespace: 'user', path: '/c/ship.md' }]);
  });

  test('skills come from the same list', async () => {
    const body = await (await api.providers.skills('claude', { workspacePath: '/' })).json();
    expect(body.success).toBe(true);
    expect(body.data.skills).toEqual([
      { name: 'review', command: '/review', description: 'Review', scope: 'user', sourcePath: '/s/review/SKILL.md' },
    ]);
  });

  test('running a command sends the expansion back as a custom result', async () => {
    const response = await api.commands.execute({
      commandName: '/ship',
      args: ['now'],
      rawArgs: 'now',
      context: { sessionId: SID },
    });
    expect(response.ok).toBe(true);
    expect(await response.json()).toEqual({ type: 'custom', command: '/ship', content: 'ran /ship now', hasBashCommands: true });
    expect(calls).toContainEqual(['expand', SID, { name: '/ship', path: undefined, args: ['now'], rawArgs: 'now' }]);
  });

  test('a command the adapter cannot expand is a readable error', async () => {
    const response = await api.commands.execute({ commandName: '/boom', context: { sessionId: SID } });
    expect(response.ok).toBe(false);
    expect((await response.json()).message).toBe('no such command');
  });

  test('an adapter that offers neither leaves the menu empty', async () => {
    off();
    off = registerRuntime({ adapter: {} as never, sessionId: SID, pendingUploads: new Map() });
    expect(await (await api.commands.list('/')).json()).toEqual({ builtIn: [], custom: [] });
    expect((await (await api.providers.skills('claude')).json()).data.skills).toEqual([]);
    expect((await api.commands.execute({ commandName: '/ship' })).status).toBe(501);
  });
});
