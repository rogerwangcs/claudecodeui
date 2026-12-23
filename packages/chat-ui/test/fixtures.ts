import type { ChatAdapter, ChatApproval, ChatMessage } from '../src';

export const SESSION_ID = 'fixture-session';

const base = {
  sessionId: SESSION_ID,
  provider: 'claude' as const,
};

/**
 * A small handwritten session in CloudCLI's message shape: a request, a
 * reply, a `Bash` call with its result, and an `Edit` that carries a diff.
 */
export const FIXTURE_MESSAGES: ChatMessage[] = [
  {
    ...base,
    id: 'm1',
    timestamp: '2026-12-23T10:00:00.000Z',
    kind: 'text',
    role: 'user',
    content: 'Rename the greet function to welcome',
  },
  {
    ...base,
    id: 'm2',
    timestamp: '2026-12-23T10:00:02.000Z',
    kind: 'text',
    role: 'assistant',
    content: 'I will look at the file and then make the change.',
  },
  {
    ...base,
    id: 'm3',
    timestamp: '2026-12-23T10:00:03.000Z',
    kind: 'tool_use',
    toolId: 'tool-bash',
    toolName: 'Bash',
    toolInput: { command: 'grep -rn "greet" src', description: 'Find uses of greet' },
  },
  {
    ...base,
    id: 'm4',
    timestamp: '2026-12-23T10:00:04.000Z',
    kind: 'tool_result',
    toolId: 'tool-bash',
    content: 'src/hello.ts:1:export function greet() {',
    isError: false,
  },
  {
    ...base,
    id: 'm5',
    timestamp: '2026-12-23T10:00:05.000Z',
    kind: 'tool_use',
    toolId: 'tool-edit',
    toolName: 'Edit',
    toolInput: {
      file_path: '/repo/src/hello.ts',
      old_string: 'export function greet() {',
      new_string: 'export function welcome() {',
    },
  },
  {
    ...base,
    id: 'm6',
    timestamp: '2026-12-23T10:00:06.000Z',
    kind: 'tool_result',
    toolId: 'tool-edit',
    content: 'The file /repo/src/hello.ts has been updated.',
    isError: false,
  },
  {
    ...base,
    id: 'm7',
    timestamp: '2026-12-23T10:00:08.000Z',
    kind: 'text',
    role: 'assistant',
    content: 'Done. `greet` is now `welcome`.',
  },
];

export type FixtureAdapter = ChatAdapter & {
  /** Everything the chat asked of the adapter, in order. */
  calls: Array<{ method: string; args: unknown[] }>;
  /** Pushes a live message to every subscriber. */
  push(message: ChatMessage): void;
};

/** An adapter over in-memory messages. Pass an empty list for an empty session. */
export function createFixtureAdapter(
  messages: ChatMessage[] = FIXTURE_MESSAGES,
  approvals: ChatApproval[] = [],
): FixtureAdapter {
  const calls: FixtureAdapter['calls'] = [];
  const listeners = new Set<(message: ChatMessage) => void>();
  const record = (method: string, ...args: unknown[]) => calls.push({ method, args });

  return {
    calls,
    push: (message) => listeners.forEach((listener) => listener(message)),
    async loadMessages(sessionId, options) {
      record('loadMessages', sessionId, options);
      const offset = options?.offset ?? 0;
      const limit = options?.limit ?? messages.length;
      const end = messages.length - offset;
      const start = Math.max(0, end - limit);
      return {
        messages: messages.slice(start, Math.max(0, end)),
        total: messages.length,
        hasMore: start > 0,
      };
    },
    subscribe(sessionId, onMessage) {
      record('subscribe', sessionId);
      listeners.add(onMessage);
      return () => {
        listeners.delete(onMessage);
      };
    },
    async sendMessage(sessionId, content, options) {
      record('sendMessage', sessionId, content, options);
    },
    async listApprovals(sessionId) {
      record('listApprovals', sessionId);
      return approvals;
    },
    async decideApproval(sessionId, requestId, decision) {
      record('decideApproval', sessionId, requestId, decision);
    },
    async readFile(sessionId, path) {
      record('readFile', sessionId, path);
      return { blob: new Blob(['fixture'], { type: 'text/plain' }), name: path };
    },
    async abort(sessionId) {
      record('abort', sessionId);
    },
  };
}
