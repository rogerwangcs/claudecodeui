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

describe('api queued messages from the adapter', () => {
  const SID = 'sess-3';
  const calls: unknown[] = [];
  const adapter = {
    queueMessage: async (sessionId: string, message: { content: string }) => {
      calls.push(['queue', sessionId, message]);
      if (message.content === '/slash') {
        throw Object.assign(new Error('A slash command cannot be combined.'), { code: 'QUEUED_MESSAGE_NOT_COMBINABLE', status: 409 });
      }
      if (message.content === 'boom') throw new Error('hub is down');
      return { queuedMessage: { content: message.content, attachments: [] }, appended: message.content === 'more' };
    },
    clearQueuedMessage: async (sessionId: string) => {
      calls.push(['clear', sessionId]);
    },
    getQueuedMessage: async (sessionId: string) => {
      calls.push(['get', sessionId]);
      return waiting;
    },
  };
  let waiting: { content: string } | null = null;
  let off: () => void;

  beforeEach(() => {
    calls.length = 0;
    off = registerRuntime({ adapter: adapter as never, sessionId: SID, pendingUploads: new Map() });
  });
  afterEach(() => off());

  test('queueing answers with the queued message and whether it was appended', async () => {
    const response = await api.user.appendQueuedMessage(SID, { content: 'more', attachments: [] });
    expect(response.ok).toBe(true);
    expect(await response.json()).toEqual({ success: true, queuedMessage: { content: 'more', attachments: [] }, appended: true });
    expect(calls).toEqual([['queue', SID, { content: 'more', attachments: [] }]]);
  });

  test('a scope that is not a session goes to the newest page, under its own session id', async () => {
    const response = await api.user.appendQueuedMessage('project:p1', { content: 'hi' });
    expect(response.ok).toBe(true);
    expect(calls).toEqual([['queue', SID, { content: 'hi' }]]);
  });

  test('a refusal keeps its code and status for the composer', async () => {
    const response = await api.user.appendQueuedMessage(SID, { content: '/slash' });
    expect(response.status).toBe(409);
    const body = await response.json();
    expect(body.success).toBe(false);
    expect(body.message).toBe('A slash command cannot be combined.');
    expect(body.error).toEqual({ code: 'QUEUED_MESSAGE_NOT_COMBINABLE', message: 'A slash command cannot be combined.' });
  });

  test('an error without a code is a readable 502', async () => {
    const response = await api.user.appendQueuedMessage(SID, { content: 'boom' });
    expect(response.status).toBe(502);
    expect((await response.json()).error).toEqual({ code: 'QUEUE_FAILED', message: 'hub is down' });
  });

  test('the drafts carry the host queue, so the card learns the message was sent', async () => {
    waiting = { content: 'still waiting' };
    let body = await (await api.user.drafts()).json();
    expect(body.drafts).toEqual([{ scope: SID, text: '', queuedMessage: { content: 'still waiting' } }]);
    waiting = null;
    body = await (await api.user.drafts()).json();
    expect(body.drafts).toEqual([{ scope: SID, text: '', queuedMessage: null }]);
    expect(calls).toEqual([['get', SID], ['get', SID]]);
  });

  test('clearing goes to the adapter', async () => {
    const response = await api.user.clearQueuedMessage(SID);
    expect(response.ok).toBe(true);
    expect(calls).toEqual([['clear', SID]]);
  });

  test('an adapter without the methods keeps the 501, and other user methods still resolve to it', async () => {
    off();
    off = registerRuntime({ adapter: {} as never, sessionId: SID, pendingUploads: new Map() });
    expect((await api.user.appendQueuedMessage(SID, { content: 'x' })).status).toBe(501);
    expect((await api.user.clearQueuedMessage(SID)).status).toBe(501);
    expect((await api.user.drafts()).status).toBe(501);
  });
});

describe('api permission modes from the adapter', () => {
  const SID = 'sess-4';
  let off: () => void;
  const withModes = () => {
    off();
    off = registerRuntime({
      adapter: { permissionModes: { modes: ['auto', 'default', 'plan'], default: 'auto' } } as never,
      sessionId: SID,
      pendingUploads: new Map(),
    });
  };

  beforeEach(() => {
    off = registerRuntime({ adapter: {} as never, sessionId: SID, pendingUploads: new Map() });
  });
  afterEach(() => off());

  test('every provider gets the host list, with its default', async () => {
    withModes();
    const body = await (await api.providers.capabilities()).json();
    expect(body.success).toBe(true);
    expect(body.data.providers.map((p: { provider: string }) => p.provider)).toEqual(['claude', 'cursor', 'codex', 'opencode']);
    for (const p of body.data.providers) {
      expect(p.permissionModes).toEqual(['auto', 'default', 'plan']);
      expect(p.defaultPermissionMode).toBe('auto');
    }
  });

  test('a pick of a listed mode is accepted, so the composer keeps it', async () => {
    withModes();
    const response = await api.providers.setSessionActivePermissionMode('claude', SID, 'plan');
    expect(response.ok).toBe(true);
    expect((await api.providers.setSessionActivePermissionMode('claude', SID, 'bypassPermissions')).status).toBe(400);
  });

  test('an adapter without modes keeps the 501 for both calls', async () => {
    expect((await api.providers.capabilities()).status).toBe(501);
    expect((await api.providers.setSessionActivePermissionMode('claude', SID, 'plan')).status).toBe(501);
  });
});
