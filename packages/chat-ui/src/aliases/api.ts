/**
 * Replaces `@/shared/api`.
 *
 * CloudCLI's chat reaches its server through this module. Here the few
 * requests a single-session view needs are answered from the host's
 * `ChatAdapter`, and every other endpoint resolves to a 501 response in
 * CloudCLI's own `{ success: false, error }` envelope. A resolved failure,
 * not a thrown one, because that is the shape the chat's callers already
 * handle: they check `response.ok` or `body.success` and fall back.
 *
 * The pure helpers (`ApiRequestError`, `readApiJson`, `readApiErrorMessage`,
 * `sessionMessagesUrl`) are re-exported from CloudCLI's real file by relative
 * path. That bypasses the alias on purpose and keeps their behavior identical.
 */
import { findRuntime, latestRuntime } from '../runtime';
import type { ChatRuntime } from '../runtime';

export {
  ApiRequestError,
  readApiErrorMessage,
  readApiJson,
  sessionMessagesUrl,
} from '../../../../src/shared/api';
export type { ApiRequestOptions } from '../../../../src/shared/api';

const jsonResponse = (body: unknown, status = 200): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

const UNAVAILABLE_MESSAGE = 'Not available in the embedded chat view.';

/**
 * The response every endpoint the package does not serve resolves to. The
 * message is also at the top level because some callers (the composer's slash
 * command path) read `body.message || body.error` and would turn the `error`
 * object into "[object Object]".
 */
export const unavailableResponse = (message: string = UNAVAILABLE_MESSAGE): Response =>
  jsonResponse(
    {
      success: false,
      message,
      error: { code: 'UNAVAILABLE', message },
    },
    501,
  );

const unavailable = (..._args: unknown[]): Promise<Response> => Promise.resolve(unavailableResponse());

/**
 * Any property the package did not implement reads as a function that resolves
 * to `unavailableResponse()`, and nested groups (`api.providers.skills`,
 * `api.git.status`) work the same way, so a newer upstream method cannot throw
 * a TypeError here.
 */
type Unavailable = ((...args: any[]) => Promise<Response>) & { [key: string]: Unavailable };

function withUnavailableFallback<T extends object>(target: T): T & { [key: string]: Unavailable } {
  return new Proxy(target, {
    get(object, property, receiver) {
      if (property in object) {
        return Reflect.get(object, property, receiver);
      }
      if (typeof property === 'symbol' || property === 'then') {
        return undefined;
      }
      return withUnavailableFallback(unavailable as unknown as object);
    },
    apply(object, thisArgument, args) {
      return Reflect.apply(object as unknown as (...a: unknown[]) => unknown, thisArgument, args);
    },
  }) as T & { [key: string]: Unavailable };
}

const abortError = () => new DOMException('The request was aborted.', 'AbortError');

/** Rejects when the signal aborts, so a request the chat gave up on stops waiting for the adapter. */
function raceAbort<T>(work: Promise<T>, signal?: AbortSignal | null): Promise<T> {
  if (!signal) return work;
  if (signal.aborted) return Promise.reject(abortError());
  return new Promise<T>((resolve, reject) => {
    const onAbort = () => reject(abortError());
    signal.addEventListener('abort', onAbort, { once: true });
    work.then(
      (value) => {
        signal.removeEventListener('abort', onAbort);
        resolve(value);
      },
      (error) => {
        signal.removeEventListener('abort', onAbort);
        reject(error);
      },
    );
  });
}

type RequestInitLike = { signal?: AbortSignal | null };

const readFileResponse = async (
  runtime: ChatRuntime | null,
  path: string,
  options?: RequestInitLike,
): Promise<Response> => {
  if (!runtime) return jsonResponse({ success: false, error: 'No chat view is mounted.' }, 404);
  try {
    const file = await raceAbort(runtime.adapter.readFile(runtime.sessionId, path), options?.signal);
    return new Response(file.blob, {
      status: 200,
      headers: file.mimeType || file.blob.type
        ? { 'Content-Type': file.mimeType || file.blob.type }
        : {},
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    return jsonResponse(
      { success: false, error: error instanceof Error ? error.message : 'Could not read the file.' },
      404,
    );
  }
};

/** Prefix of the `path` an attachment gets between the upload step and the send frame. */
export const UPLOAD_PATH_PREFIX = 'chat-ui-upload:';

const emptySuccess = (data: unknown) => (..._args: unknown[]) => Promise.resolve(jsonResponse({ success: true, data }));

const implemented = {
  /**
   * Custom slash commands come from the adapter when it offers them. There are no built-in ones: they act on
   * CloudCLI's own server. Without the adapter methods the menu is empty rather than an error.
   */
  commands: {
    list: async (..._args: unknown[]): Promise<Response> => {
      const runtime = latestRuntime();
      const list = runtime?.adapter.listCommands;
      if (!runtime || !list) return jsonResponse({ builtIn: [], custom: [] });
      try {
        const found = await list.call(runtime.adapter, runtime.sessionId);
        return jsonResponse({ builtIn: [], custom: found.commands });
      } catch {
        // A menu that cannot load is empty, not an error the composer has to explain.
        return jsonResponse({ builtIn: [], custom: [] });
      }
    },
    /** A readable error so a command that cannot run shows a sentence, not "[object Object]". */
    execute: async (payload: unknown): Promise<Response> => {
      const body = (payload ?? {}) as {
        commandName?: string;
        commandPath?: string;
        args?: string[];
        rawArgs?: string;
        context?: { sessionId?: string | null };
      };
      const runtime = findRuntime(body.context?.sessionId) ?? latestRuntime();
      const expand = runtime?.adapter.expandCommand;
      if (!runtime || !expand || !body.commandName) {
        return unavailableResponse('Slash commands are not available in this chat.');
      }
      try {
        const out = await expand.call(runtime.adapter, runtime.sessionId, {
          name: body.commandName,
          path: body.commandPath,
          args: body.args ?? [],
          rawArgs: body.rawArgs ?? '',
        });
        return jsonResponse({ type: 'custom', command: body.commandName, content: out.content, hasBashCommands: !!out.hasBashCommands });
      } catch (error) {
        return unavailableResponse(error instanceof Error ? error.message : 'The command could not be run.');
      }
    },
  },

  providers: {
    /** Skills for the `/` menu. Picking one types its command into the composer, so nothing else is needed to run it. */
    skills: async (..._args: unknown[]): Promise<Response> => {
      const runtime = latestRuntime();
      const list = runtime?.adapter.listCommands;
      if (!runtime || !list) return jsonResponse({ success: true, data: { skills: [] } });
      try {
        const found = await list.call(runtime.adapter, runtime.sessionId);
        return jsonResponse({ success: true, data: { skills: found.skills } });
      } catch {
        return jsonResponse({ success: true, data: { skills: [] } });
      }
    },
    /**
     * The counter's first value, before any page has set it: the newest page's usage, read through the adapter.
     * A null `data` leaves the counter empty, as it is for an adapter that reports none.
     */
    sessionTokenUsage: async (sessionId: string): Promise<Response> => {
      const runtime = findRuntime(sessionId);
      if (!runtime) return jsonResponse({ success: false, error: 'No chat view is mounted.' }, 404);
      try {
        const page = await runtime.adapter.loadMessages(sessionId, { limit: 1, offset: 0 });
        return jsonResponse({ success: true, data: page.tokenUsage ?? null });
      } catch {
        return jsonResponse({ success: true, data: null });
      }
    },
    /** No per-session model record exists, so the composer keeps its own default. */
    sessionActiveModel: emptySuccess({}),

    /**
     * History pages. The adapter pages from the tail of the transcript, the
     * same contract as CloudCLI's own route: `offset` 0 is the newest page.
     */
    sessionMessages: async (
      sessionId: string,
      pagination: { limit?: number | null; offset?: number } = {},
      options?: RequestInitLike,
    ): Promise<Response> => {
      const runtime = findRuntime(sessionId);
      if (!runtime) return jsonResponse({ success: false, error: 'No chat view is mounted.' }, 404);
      try {
        const page = await raceAbort(
          runtime.adapter.loadMessages(sessionId, {
            limit: pagination.limit ?? null,
            offset: pagination.offset ?? 0,
          }),
          options?.signal,
        );
        return jsonResponse({
          success: true,
          data: {
            messages: page.messages,
            total: page.total,
            hasMore: page.hasMore,
            // CloudCLI's own pages carry it too, and the chat sets its token counter from it.
            ...(page.tokenUsage ? { tokenUsage: page.tokenUsage } : {}),
          },
        });
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') throw error;
        return jsonResponse(
          { success: false, error: error instanceof Error ? error.message : 'Could not load messages.' },
          502,
        );
      }
    },
  },

  /**
   * A project file the transcript links to, such as a markdown image. The
   * project id is the session id, so the right adapter answers.
   */
  readFileBlob: (projectId: string, filePath: string, options?: RequestInitLike): Promise<Response> =>
    readFileResponse(findRuntime(projectId), filePath, options),

  assets: {
    /**
     * Composer attachments. Nothing is uploaded here: the files stay in memory
     * and the send frame hands the bytes to `adapter.sendMessage`.
     */
    uploadFiles: async (formData: FormData, requestId?: string): Promise<Response> => {
      const runtime = latestRuntime();
      if (!runtime) return jsonResponse({ success: false, error: 'No chat view is mounted.' }, 404);
      const files = formData.getAll('files').filter((entry): entry is File => entry instanceof File);
      const attachments = files.map((file, index) => {
        const path = `${UPLOAD_PATH_PREFIX}${requestId ?? 'upload'}-${index}-${file.name}`;
        runtime.pendingUploads.set(path, {
          name: file.name,
          mimeType: file.type || undefined,
          size: file.size,
          data: file,
        });
        return { path, name: file.name, mimeType: file.type || undefined, size: file.size };
      });
      return jsonResponse({ success: true, attachments });
    },
    /** A file attached to a message, named by its stored file name. */
    file: (storedName: string): Promise<Response> => readFileResponse(latestRuntime(), storedName),
    /** An image attached to a message, named by its stored file name. */
    image: (filename: string, options?: RequestInitLike): Promise<Response> =>
      readFileResponse(latestRuntime(), filename, options),
  },
};

export const api = withUnavailableFallback(
  Object.assign({}, implemented, {
    commands: withUnavailableFallback(implemented.commands),
    providers: withUnavailableFallback(implemented.providers),
    assets: withUnavailableFallback(implemented.assets),
  }),
);

/** Voice is not offered in the embedded view. */
export function voiceConfigSignature(): string {
  return 'unavailable';
}

export function transcribeVoice(_blob: Blob, _filename: string): Promise<Response> {
  return Promise.resolve(unavailableResponse());
}

export function synthesizeVoice(_text: string, _signal: AbortSignal): Promise<Response> {
  return Promise.resolve(unavailableResponse());
}
