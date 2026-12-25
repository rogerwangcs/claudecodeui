import type { ChatAdapter } from './adapter';

/**
 * What the aliased `@/shared/api` needs to know to answer a request: which
 * adapter serves it and for which session. Each mounted `ChatView` registers
 * itself here, because the chat code reaches `api` as a module singleton with
 * no way to pass the adapter through.
 */
export type ChatRuntime = {
  adapter: ChatAdapter;
  sessionId: string;
  /** Files the user attached in the composer, kept until the send frame claims them. */
  pendingUploads: Map<string, { name: string; mimeType?: string; size?: number; data: Blob }>;
};

const runtimes: ChatRuntime[] = [];

/** Makes a runtime the answer for its session. Returns the function that removes it. */
export function registerRuntime(runtime: ChatRuntime): () => void {
  runtimes.push(runtime);
  return () => {
    const index = runtimes.lastIndexOf(runtime);
    if (index >= 0) runtimes.splice(index, 1);
  };
}

/** The most recently mounted runtime for a session, if any. */
export function findRuntime(sessionId: string | null | undefined): ChatRuntime | null {
  if (!sessionId) return null;
  for (let index = runtimes.length - 1; index >= 0; index -= 1) {
    if (runtimes[index].sessionId === sessionId) return runtimes[index];
  }
  return null;
}

/**
 * The most recently mounted runtime. Used for chat attachments, which the
 * transcript names by file name alone, so no session id reaches the request.
 * With one `ChatView` mounted this is exactly that view's adapter.
 */
export function latestRuntime(): ChatRuntime | null {
  return runtimes.length > 0 ? runtimes[runtimes.length - 1] : null;
}
