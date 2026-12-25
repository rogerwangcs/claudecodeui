import { useEffect, useMemo, useRef } from 'react';
import type { CSSProperties } from 'react';

// Initializes i18next with CloudCLI's resources. The chat reads strings through
// react-i18next's global instance, so importing the config is the whole setup.
import '@/modules/i18n/config';
import { ChatInterface } from '@/modules/chat';
import { SessionProtectionProvider } from '@/shared/context/SessionProtectionContext';
import { UiPreferencesProvider } from '@/shared/context/UiPreferencesContext';
import type { LLMProvider, Project, ProjectSession, ThemeMode } from '@/shared/types';
import { cn } from '@/shared/utils';

import type { ChatAdapter } from './adapter';
import { ThemeProvider, useResolvedDarkMode } from './aliases/theme-context';
import { WebSocketProvider, useWebSocket } from './aliases/websocket-context';
import { holdPortalHost, setPortalHostDark } from './portal';
import { registerRuntime } from './runtime';
import type { ChatRuntime } from './runtime';

export type ChatViewProps = {
  /** The agent session to show. The adapter is asked for this session's messages. */
  sessionId: string;
  /** Where the chat's data comes from and where its replies and decisions go. */
  adapter: ChatAdapter;
  /** Which agent runs the session. Decides the labels and capabilities the chat shows. Defaults to `claude`. */
  provider?: LLMProvider;
  /** A name for the session, used where the chat labels it. */
  title?: string;
  /** Show the model's thinking blocks. Off by default. */
  showThinking?: boolean;
  /** Show the raw JSON of tool inputs. Off by default. */
  showRawParameters?: boolean;
  /** Send with Ctrl or Cmd plus Enter, so plain Enter inserts a newline. Off by default. */
  sendByCtrlEnter?: boolean;
  /** Light, dark, or follow the OS. Defaults to `system`. */
  theme?: ThemeMode;
  /** Called when the chat asks to open a file, such as a path in a tool result. */
  onFileOpen?: (filePath: string) => void;
  /**
   * When set to a non-empty string, the composer cannot be used and the string
   * is shown under it as the reason. Sending is also refused, so a keyboard
   * shortcut that slips past the disabled composer fails with the same reason.
   * Null, undefined or an empty string leave the composer as it is.
   */
  composerDisabledReason?: string | null;
  /** Extra class names for the wrapper element. Give it a height: the chat fills it. */
  className?: string;
  style?: CSSProperties;
};

function ChatSurface({
  sessionId,
  provider,
  title,
  showThinking,
  showRawParameters,
  sendByCtrlEnter,
  onFileOpen,
}: Pick<
  ChatViewProps,
  'sessionId' | 'title' | 'showThinking' | 'showRawParameters' | 'sendByCtrlEnter' | 'onFileOpen'
> & { provider: LLMProvider }) {
  const { ws, sendMessage } = useWebSocket();

  // The chat is written for a project that holds sessions. One session stands
  // in for both, so the project id and the session id are the same string.
  const project = useMemo<Project>(() => ({
    projectId: sessionId,
    displayName: title || 'Chat',
    fullPath: '/',
    path: '/',
  }), [sessionId, title]);

  const session = useMemo<ProjectSession>(() => ({
    id: sessionId,
    title,
    summary: title,
    provider,
    __provider: provider,
    __projectId: sessionId,
  }), [sessionId, title, provider]);

  return (
    <ChatInterface
      isActive
      selectedProject={project}
      selectedSession={session}
      routeSessionId={sessionId}
      ws={ws}
      sendMessage={sendMessage}
      onFileOpen={onFileOpen}
      showThinking={showThinking}
      showRawParameters={showRawParameters}
      sendByCtrlEnter={sendByCtrlEnter}
    />
  );
}

/**
 * CloudCLI's chat for one agent session: the transcript, the composer and the
 * tool approvals. It renders inside one wrapper element, which carries every
 * style the package adds, and needs a parent with a height.
 */
export function ChatView({
  sessionId,
  adapter: hostAdapter,
  provider = 'claude',
  title,
  showThinking = false,
  showRawParameters = false,
  sendByCtrlEnter = false,
  theme = 'system',
  onFileOpen,
  composerDisabledReason,
  className,
  style,
}: ChatViewProps) {
  const disabledReason = composerDisabledReason?.trim() ? composerDisabledReason : null;
  const disabledReasonRef = useRef<string | null>(disabledReason);
  disabledReasonRef.current = disabledReason;

  // Stable for as long as the host's adapter is, so a reason that comes and
  // goes does not re-subscribe the view. It refuses a send while a reason is set.
  const adapter = useMemo<ChatAdapter>(() => {
    const guarded = Object.create(hostAdapter) as ChatAdapter;
    guarded.sendMessage = (id, content, options) => {
      const reason = disabledReasonRef.current;
      return reason ? Promise.reject(new Error(reason)) : hostAdapter.sendMessage(id, content, options);
    };
    return guarded;
  }, [hostAdapter]);

  const wrapperRef = useRef<HTMLDivElement>(null);
  // The composer is CloudCLI's own markup with no disabled switch, so it is made
  // `inert` (no clicks, no focus, no typing) while a reason is set. It mounts
  // and remounts as the chat re-renders, hence the observer.
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return undefined;
    const apply = () => {
      for (const form of wrapper.querySelectorAll<HTMLElement>('[data-slot="prompt-input"]')) {
        if (disabledReason) {
          if (!form.hasAttribute('inert')) form.setAttribute('inert', '');
          form.style.opacity = '0.5';
        } else if (form.hasAttribute('inert')) {
          form.removeAttribute('inert');
          form.style.opacity = '';
        }
      }
    };
    apply();
    if (!disabledReason) return undefined;
    const observer = new MutationObserver(apply);
    observer.observe(wrapper, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      for (const form of wrapper.querySelectorAll<HTMLElement>('[data-slot="prompt-input"]')) {
        form.removeAttribute('inert');
        form.style.opacity = '';
      }
    };
  }, [disabledReason]);

  const runtime = useMemo<ChatRuntime>(
    () => ({ adapter, sessionId, pendingUploads: new Map() }),
    [adapter, sessionId],
  );

  // Registered during render, not in an effect: the chat's first history
  // request runs in an effect of a descendant, which runs before an effect here.
  // The effect registers again because StrictMode runs its cleanup and then its
  // setup on a view that stays mounted.
  const registrationRef = useRef<{ runtime: ChatRuntime | null; off: (() => void) | null }>({
    runtime: null,
    off: null,
  });
  const ensureRegistered = (target: ChatRuntime) => {
    const registration = registrationRef.current;
    if (registration.runtime === target && registration.off) return;
    registration.off?.();
    registration.off = registerRuntime(target);
    registration.runtime = target;
  };
  ensureRegistered(runtime);
  useEffect(() => {
    ensureRegistered(runtime);
    return () => {
      const registration = registrationRef.current;
      if (registration.runtime === runtime) {
        registration.off?.();
        registration.off = null;
        registration.runtime = null;
      }
    };
    // `ensureRegistered` only reads refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runtime]);

  useEffect(() => holdPortalHost(), []);

  const isDark = useResolvedDarkMode(theme);
  useEffect(() => {
    setPortalHostDark(isDark);
  }, [isDark]);

  return (
    <div
      className={cn('cui-root cui-view', isDark && 'dark', className)}
      style={style}
      data-chat-ui=""
      data-composer-disabled={disabledReason ? '' : undefined}
      ref={wrapperRef}
    >
      <ThemeProvider mode={theme}>
        <UiPreferencesProvider>
          <SessionProtectionProvider>
            <WebSocketProvider runtime={runtime} provider={provider}>
              <ChatSurface
                sessionId={sessionId}
                provider={provider}
                title={title}
                showThinking={showThinking}
                showRawParameters={showRawParameters}
                sendByCtrlEnter={sendByCtrlEnter}
                onFileOpen={onFileOpen}
              />
            </WebSocketProvider>
          </SessionProtectionProvider>
        </UiPreferencesProvider>
      </ThemeProvider>
      {disabledReason ? (
        <div className="cui-composer-notice" role="status">
          {disabledReason}
        </div>
      ) : null}
    </div>
  );
}
