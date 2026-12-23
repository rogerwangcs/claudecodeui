/**
 * Replaces `@/shared/context/WebSocketContext`.
 *
 * CloudCLI's chat talks to its server over one WebSocket: it listens to every
 * frame through `subscribe` and writes request frames through `sendMessage`.
 * This provider keeps that surface and puts the host's `ChatAdapter` behind
 * it. Messages the adapter pushes are dispatched to the listeners as frames.
 * The few request frames a single-session view sends become adapter calls.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from 'react';
import type { ReactNode } from 'react';

import type { ServerEvent } from '@/shared/types';

import type { ChatAdapter, ChatSendAttachment } from '../adapter';
import type { ChatRuntime } from '../runtime';
import { UPLOAD_PATH_PREFIX } from './api';

type ServerEventListener = (event: ServerEvent) => void;

type ConnectionStatus = 'connecting' | 'connected' | 'disconnected';

type WebSocketContextType = {
  ws: WebSocket | null;
  sendMessage: (message: unknown) => void;
  subscribe: (listener: ServerEventListener) => () => void;
  isConnected: boolean;
  connectionStatus: ConnectionStatus;
};

const WebSocketContext = createContext<WebSocketContextType | null>(null);

export const useWebSocket = () => {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error('useWebSocket must be used within a WebSocketProvider');
  }
  return context;
};

/**
 * The chat only checks that a socket object exists before it subscribes a
 * session, and never calls a method on it. There is no real socket here.
 */
const SOCKET_PLACEHOLDER = Object.freeze({ readyState: 1 }) as unknown as WebSocket;

type SendFrame = {
  type?: string;
  content?: string;
  requestId?: string;
  allow?: boolean;
  message?: string;
  updatedInput?: unknown;
  options?: { attachments?: Array<{ path?: string }>; model?: unknown; permissionMode?: unknown };
};

const nowIso = () => new Date().toISOString();

type ProviderProps = {
  runtime: ChatRuntime;
  /** Which provider label the dispatched frames carry. */
  provider: string;
  children: ReactNode;
};

/**
 * Mounted by `ChatView`. Not the same signature as CloudCLI's provider, which
 * takes only children: this one needs the runtime of the view it serves.
 */
export function WebSocketProvider({ runtime, provider, children }: ProviderProps) {
  const listenersRef = useRef(new Set<ServerEventListener>());
  const runtimeRef = useRef(runtime);
  runtimeRef.current = runtime;
  const providerRef = useRef(provider);
  providerRef.current = provider;

  const dispatch = useCallback((event: ServerEvent) => {
    for (const listener of listenersRef.current) {
      try {
        listener(event);
      } catch (error) {
        console.error('Chat listener error:', error);
      }
    }
  }, []);

  // Live messages from the adapter. Re-subscribes when the session or adapter changes.
  const { adapter, sessionId } = runtime;
  useEffect(() => {
    let stopped = false;
    let unsubscribe: (() => void) | null = null;
    const deliver = (message: ServerEvent) => {
      if (stopped) return;
      dispatch({ sessionId, ...message });
    };
    Promise.resolve(adapter.subscribe(sessionId, deliver as Parameters<ChatAdapter['subscribe']>[1])).then(
      (stop) => {
        if (stopped) {
          stop();
        } else {
          unsubscribe = stop;
        }
      },
      (error) => console.error('Chat subscription failed:', error),
    );
    return () => {
      stopped = true;
      unsubscribe?.();
    };
  }, [adapter, sessionId, dispatch]);

  const sendMessage = useCallback((frame: unknown) => {
    const { adapter: currentAdapter, sessionId: currentSessionId, pendingUploads } = runtimeRef.current;
    const request = (frame ?? {}) as SendFrame;

    const reportFailure = (error: unknown) => {
      dispatch({
        kind: 'error',
        id: `chat_ui_error_${Date.now()}`,
        sessionId: currentSessionId,
        provider: providerRef.current,
        timestamp: nowIso(),
        content: error instanceof Error ? error.message : String(error),
      });
      dispatch({
        kind: 'complete',
        sessionId: currentSessionId,
        provider: providerRef.current,
        timestamp: nowIso(),
        success: false,
      });
    };

    switch (request.type) {
      case 'chat.subscribe': {
        // The ack is what restores the pending approvals, and says the session is idle.
        void currentAdapter.listApprovals(currentSessionId).then(
          (approvals) => {
            dispatch({
              kind: 'chat_subscribed',
              sessionId: currentSessionId,
              timestamp: nowIso(),
              isProcessing: false,
              pendingPermissions: approvals.map((approval) => ({
                requestId: approval.requestId,
                toolName: approval.toolName,
                input: approval.input,
                context: approval.context,
                sessionId: currentSessionId,
              })),
            });
          },
          (error) => console.error('Listing approvals failed:', error),
        );
        return;
      }

      case 'chat.send': {
        const attachments: ChatSendAttachment[] = [];
        for (const descriptor of request.options?.attachments ?? []) {
          const path = descriptor?.path;
          if (typeof path === 'string' && path.startsWith(UPLOAD_PATH_PREFIX)) {
            const upload = pendingUploads.get(path);
            if (upload) {
              attachments.push(upload);
              pendingUploads.delete(path);
            }
          }
        }
        void currentAdapter
          .sendMessage(currentSessionId, request.content ?? '', {
            ...(attachments.length > 0 ? { attachments } : {}),
            ...(typeof request.options?.model === 'string' ? { model: request.options.model } : {}),
            ...(typeof request.options?.permissionMode === 'string'
              ? { permissionMode: request.options.permissionMode }
              : {}),
          })
          .catch(reportFailure);
        return;
      }

      case 'chat.permission-response': {
        const requestId = request.requestId;
        if (!requestId) return;
        void currentAdapter
          .decideApproval(currentSessionId, requestId, {
            allow: Boolean(request.allow),
            ...(request.message ? { message: request.message } : {}),
            ...(request.updatedInput !== undefined ? { updatedInput: request.updatedInput } : {}),
          })
          .then(
            () => {
              dispatch({
                kind: 'permission_resolved',
                requestId,
                sessionId: currentSessionId,
                provider: providerRef.current,
                timestamp: nowIso(),
              });
            },
            (error) => console.error('Deciding the approval failed:', error),
          );
        return;
      }

      case 'chat.abort': {
        void currentAdapter.abort?.(currentSessionId)?.catch((error: unknown) => {
          console.error('Aborting the turn failed:', error);
        });
        return;
      }

      default:
        // Steering, editing, side questions, background task controls and the
        // like have no adapter method, so they are dropped.
        return;
    }
  }, [dispatch]);

  const subscribe = useCallback((listener: ServerEventListener) => {
    listenersRef.current.add(listener);
    return () => {
      listenersRef.current.delete(listener);
    };
  }, []);

  const value = useMemo<WebSocketContextType>(() => ({
    ws: SOCKET_PLACEHOLDER,
    sendMessage,
    subscribe,
    isConnected: true,
    connectionStatus: 'connected',
  }), [sendMessage, subscribe]);

  return <WebSocketContext.Provider value={value}>{children}</WebSocketContext.Provider>;
}

export default WebSocketContext;
