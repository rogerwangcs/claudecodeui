import { version as reactVersion } from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, test } from 'vitest';

import { ChatView } from '../src';
import type { ChatAdapter } from '../src';
import { FIXTURE_MESSAGES, SESSION_ID, createFixtureAdapter } from './fixtures';

const view = (adapter: ChatAdapter, props: Partial<Parameters<typeof ChatView>[0]> = {}) => (
  <div style={{ height: 600 }}>
    <ChatView sessionId={SESSION_ID} adapter={adapter} theme="light" {...props} />
  </div>
);

/** The element `ChatView` renders. Every package style is scoped under it. */
const wrapperOf = (container: HTMLElement) => container.querySelector<HTMLElement>('.cui-root[data-chat-ui]');

/**
 * The assertions the render test stands on. They throw, rather than call
 * `expect`, so the tests below can prove they fail on a view that renders
 * nothing or renders outside the wrapper.
 */
function assertConversationRendered(container: HTMLElement) {
  const wrapper = wrapperOf(container);
  if (!wrapper) throw new Error('ChatView rendered no .cui-root wrapper element');

  const messages = Array.from(wrapper.querySelectorAll<HTMLElement>('.chat-message'));
  const user = messages.find((node) => node.classList.contains('user'));
  if (!user?.textContent?.includes('Rename the greet function to welcome')) {
    throw new Error('the user message did not render');
  }

  const assistant = messages.find(
    (node) => node.classList.contains('assistant') && node.textContent?.includes('I will look at the file'),
  );
  if (!assistant) throw new Error('the assistant message did not render');

  // A collapsed tool call: the Bash row, closed, showing its command.
  const bash = Array.from(wrapper.querySelectorAll<HTMLElement>('[role="button"][aria-expanded="false"]')).find(
    (node) => node.textContent?.includes('grep -rn "greet" src'),
  );
  if (!bash) throw new Error('the collapsed Bash tool call did not render');

  // An edit diff: the Edit section is closed, and holds a removed and an added line.
  const edit = Array.from(wrapper.querySelectorAll<HTMLElement>('button[aria-expanded="false"]')).find(
    (node) => node.textContent?.includes('Edit') && node.textContent?.includes('hello.ts'),
  );
  if (!edit) throw new Error('the collapsed Edit tool call did not render');
  const section = edit.closest('div[data-state]');
  const text = section?.textContent ?? '';
  if (!text.includes('export function greet() {') || !text.includes('export function welcome() {')) {
    throw new Error('the edit diff did not render both sides of the change');
  }
  const removed = Array.from(section!.querySelectorAll('.text-red-800')).some((node) =>
    node.textContent?.includes('greet'),
  );
  const added = Array.from(section!.querySelectorAll('.text-green-800')).some((node) =>
    node.textContent?.includes('welcome'),
  );
  if (!removed || !added) throw new Error('the edit diff did not mark the removed and added lines');
}

async function renderConversation(adapter = createFixtureAdapter(), props: Partial<Parameters<typeof ChatView>[0]> = {}) {
  const result = render(view(adapter, props));
  await waitFor(() => {
    expect(result.container.textContent).toContain('Rename the greet function to welcome');
  });
  return { ...result, adapter };
}

describe('ChatView under React 19', () => {
  test('is rendering with React 19', () => {
    expect(reactVersion.startsWith('19.')).toBe(true);
  });

  test('renders user and assistant messages, a collapsed tool call and an edit diff', async () => {
    const { container } = await renderConversation();

    expect(() => assertConversationRendered(container)).not.toThrow();

    // Spelled out, so a failure names the part that is missing.
    const wrapper = wrapperOf(container)!;
    expect(wrapper.querySelector('.chat-message.user')?.textContent).toContain('Rename the greet function to welcome');
    expect(wrapper.querySelector('.chat-message.assistant')?.textContent).toContain('I will look at the file');
    expect(screen.getByText('grep -rn "greet" src').closest('[role="button"]')?.getAttribute('aria-expanded')).toBe('false');
    expect(screen.getByText('export function welcome() {').className).toContain('text-green-800');
    expect(screen.getByText('export function greet() {').className).toContain('text-red-800');
    expect(screen.getByText('hello.ts')).toBeTruthy();
  });

  test('asked the adapter for this session only', async () => {
    const { adapter } = await renderConversation();
    const methods = adapter.calls.map((call) => call.method);
    expect(methods).toContain('loadMessages');
    expect(methods).toContain('subscribe');
    expect(methods).toContain('listApprovals');
    for (const call of adapter.calls) {
      expect(call.args[0]).toBe(SESSION_ID);
    }
  });
});

describe('the render test is not vacuous', () => {
  test('an adapter with no messages fails it and shows the empty state', async () => {
    const adapter = createFixtureAdapter([]);
    const { container } = render(view(adapter));
    await waitFor(() => expect(adapter.calls.map((call) => call.method)).toContain('loadMessages'));

    expect(() => assertConversationRendered(container)).toThrow(/user message did not render/);
    expect(container.querySelector('.chat-message')).toBeNull();
    // The empty state is the provider picker, not a conversation.
    expect(wrapperOf(container)?.textContent ?? '').not.toContain('Rename the greet function');
  });

  test('the same markup outside the package wrapper fails it', async () => {
    const { container } = await renderConversation();
    const wrapper = wrapperOf(container)!;

    const bare = document.createElement('div');
    bare.innerHTML = wrapper.innerHTML;
    expect(bare.textContent).toContain('Rename the greet function to welcome');
    expect(() => assertConversationRendered(bare)).toThrow(/no \.cui-root wrapper/);
  });

  test('a conversation with the edit removed fails it', async () => {
    const withoutEdit = FIXTURE_MESSAGES.filter((message) => !message.id.startsWith('m5') && message.id !== 'm6');
    const { container } = await renderConversation(createFixtureAdapter(withoutEdit));
    expect(() => assertConversationRendered(container)).toThrow(/Edit tool call did not render/);
  });
});

describe('the adapter round trip', () => {
  test('a message pushed through subscribe appears', async () => {
    const { adapter, container } = await renderConversation();
    await act(async () => {
      adapter.push({
        id: 'live-1',
        sessionId: SESSION_ID,
        provider: 'claude',
        timestamp: '2026-12-23T10:05:00.000Z',
        kind: 'text',
        role: 'assistant',
        content: 'A reply that arrived while the chat was open.',
      });
    });
    await waitFor(() => expect(container.textContent).toContain('A reply that arrived while the chat was open.'));
  });

  test('a reply goes to adapter.sendMessage with the session id', async () => {
    const { adapter, container } = await renderConversation();
    const textarea = container.querySelector('textarea');
    expect(textarea).not.toBeNull();

    fireEvent.change(textarea!, { target: { value: 'Also update the README' } });
    fireEvent.keyDown(textarea!, { key: 'Enter', code: 'Enter' });

    await waitFor(() => {
      expect(adapter.calls.find((call) => call.method === 'sendMessage')).toBeTruthy();
    });
    const send = adapter.calls.find((call) => call.method === 'sendMessage')!;
    expect(send.args[0]).toBe(SESSION_ID);
    expect(send.args[1]).toBe('Also update the README');
    // The sent text is echoed into the transcript at once.
    await waitFor(() => expect(container.textContent).toContain('Also update the README'));
  });

  test('composerDisabledReason shows the reason, makes the composer inert and refuses a send', async () => {
    const reason = 'The agent is working. You can reply when it stops.';
    const { adapter, container, rerender } = await renderConversation(createFixtureAdapter(), {
      composerDisabledReason: reason,
    });
    const wrapper = wrapperOf(container)!;
    expect(wrapper.querySelector('.cui-composer-notice')?.textContent).toBe(reason);
    await waitFor(() => {
      const form = wrapper.querySelector('[data-slot="prompt-input"]');
      expect(form).not.toBeNull();
      expect(form!.hasAttribute('inert')).toBe(true);
    });

    // A send that slips past the inert composer is refused by the adapter guard, not delivered.
    const textarea = container.querySelector('textarea')!;
    fireEvent.change(textarea, { target: { value: 'Too early' } });
    fireEvent.keyDown(textarea, { key: 'Enter', code: 'Enter' });
    await waitFor(() => expect(container.textContent).toContain(reason));
    expect(adapter.calls.some((call) => call.method === 'sendMessage')).toBe(false);

    // Clearing the reason restores the composer.
    rerender(view(adapter, { composerDisabledReason: null }));
    await waitFor(() => {
      expect(wrapper.querySelector('.cui-composer-notice')).toBeNull();
      expect(wrapper.querySelector('[data-slot="prompt-input"]')!.hasAttribute('inert')).toBe(false);
    });
  });

  test('without composerDisabledReason the composer is not inert and no notice shows', async () => {
    const { container } = await renderConversation();
    const wrapper = wrapperOf(container)!;
    expect(wrapper.querySelector('.cui-composer-notice')).toBeNull();
    expect(wrapper.querySelector('[data-slot="prompt-input"]')?.hasAttribute('inert')).toBe(false);
  });

  test('a pending approval is listed and Deny goes to adapter.decideApproval', async () => {
    const adapter = createFixtureAdapter(FIXTURE_MESSAGES, [
      { requestId: 'req-1', toolName: 'Bash', input: { command: 'rm -rf build' } },
    ]);
    await renderConversation(adapter);

    const deny = await screen.findByRole('button', { name: 'Deny' });
    fireEvent.click(deny);

    await waitFor(() => {
      expect(adapter.calls.find((call) => call.method === 'decideApproval')).toBeTruthy();
    });
    const decision = adapter.calls.find((call) => call.method === 'decideApproval')!;
    expect(decision.args[0]).toBe(SESSION_ID);
    expect(decision.args[1]).toBe('req-1');
    expect(decision.args[2]).toMatchObject({ allow: false });
  });
});

describe('what the chat renders from message content', () => {
  test('markdown does not render raw HTML from message content', async () => {
    const hostile = [
      '<script>window.__chatUiPwned = 1</script>',
      '<img src="x" onerror="window.__chatUiPwned = 1">',
      '<b id="raw-html-bold">bold</b>',
      '<a href="javascript:window.__chatUiPwned=1" id="raw-html-link">link</a>',
      '',
      'Plain **markdown** still renders.',
    ].join('\n');
    const messages = [
      { ...FIXTURE_MESSAGES[0] },
      { ...FIXTURE_MESSAGES[1], id: 'hostile', content: hostile },
    ];
    const { container } = await renderConversation(createFixtureAdapter(messages));
    await waitFor(() => expect(container.textContent).toContain('Plain markdown still renders.'));

    expect(container.querySelector('script')).toBeNull();
    expect(container.querySelector('img[onerror]')).toBeNull();
    expect(container.querySelector('#raw-html-bold')).toBeNull();
    expect(container.querySelector('#raw-html-link')).toBeNull();
    expect((window as unknown as { __chatUiPwned?: number }).__chatUiPwned).toBeUndefined();
    expect(container.querySelector('strong')?.textContent).toBe('markdown');
    // The tags are shown as literal text, not interpreted.
    expect(container.querySelector('.chat-message.assistant .prose')?.textContent).toContain('<script>');
  });

  test('markdown links with a javascript: URL lose the URL', async () => {
    const messages = [
      { ...FIXTURE_MESSAGES[0] },
      { ...FIXTURE_MESSAGES[1], id: 'link', content: '[click me](javascript:window.__chatUiPwned=1) and [ok](https://example.com/a)' },
    ];
    const { container } = await renderConversation(createFixtureAdapter(messages));
    await waitFor(() => expect(container.textContent).toContain('click me'));
    const hrefs = Array.from(container.querySelectorAll('.chat-message.assistant a')).map((link) => link.getAttribute('href') ?? '');
    expect(hrefs.some((href) => href.startsWith('javascript:'))).toBe(false);
    expect(hrefs).toContain('https://example.com/a');
  });
});

describe('styling and the host page', () => {
  test('the wrapper carries the theme and the host document is left alone', async () => {
    const before = document.documentElement.className;
    const { container, rerender } = await renderConversation(createFixtureAdapter(), { theme: 'dark' });
    expect(wrapperOf(container)?.classList.contains('dark')).toBe(true);
    expect(document.documentElement.className).toBe(before);
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    rerender(view(createFixtureAdapter(), { theme: 'light' }));
    await waitFor(() => expect(wrapperOf(container)?.classList.contains('dark')).toBe(false));
  });

  test('the portal element exists while mounted and is removed on unmount', async () => {
    const { unmount } = await renderConversation();
    const host = document.querySelector('[data-chat-ui-portal]');
    expect(host).not.toBeNull();
    expect(host?.classList.contains('cui-root')).toBe(true);
    unmount();
    expect(document.querySelector('[data-chat-ui-portal]')).toBeNull();
  });
});
