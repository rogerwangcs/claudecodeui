import type { NormalizedMessage } from '@/shared/types';

/**
 * One message of a session's transcript, in CloudCLI's own wire shape. An
 * adapter returns these from `loadMessages` and pushes them through
 * `subscribe`; the chat renders them as is.
 */
export type ChatMessage = NormalizedMessage;

/** The kinds a message can have (`text`, `tool_use`, `tool_result`, `stream_delta`, `complete`, ...). */
export type ChatMessageKind = NormalizedMessage['kind'];

/** One page of a session's messages, oldest first within the page. */
export type ChatMessagePage = {
  messages: ChatMessage[];
  /** How many messages the whole session has, not just this page. */
  total: number;
  /** True when messages older than this page exist. */
  hasMore: boolean;
  /**
   * The session's context-window usage, which the composer's token counter shows. The chat reads `used` (or the
   * `inputTokens` and `outputTokens` sum), and the detail view reads `total`, the cache counts and `breakdown`.
   * Leave it out and the counter stays empty.
   */
  tokenUsage?: Record<string, unknown>;
};

/**
 * How `loadMessages` pages. Pages count from the end of the transcript: an
 * `offset` of 0 is the newest `limit` messages, an `offset` of `limit` the
 * page before it. A `limit` of null asks for the whole transcript.
 */
export type ChatLoadOptions = {
  limit?: number | null;
  offset?: number;
};

/** What the composer sends. `content` is the typed text. */
export type ChatSendOptions = {
  /** Files the user attached, already read into memory. */
  attachments?: ChatSendAttachment[];
  /** The model the composer had selected, when the host exposes one. */
  model?: string;
  /** The permission mode the composer had selected. */
  permissionMode?: string;
};

export type ChatSendAttachment = {
  name: string;
  mimeType?: string;
  size?: number;
  /** The file bytes. */
  data: Blob;
};

/** A tool call waiting for a yes or no. */
export type ChatApproval = {
  requestId: string;
  toolName: string;
  /** The tool's input, shown to the person deciding. */
  input?: unknown;
  /** Extra context the host wants shown with the request. */
  context?: unknown;
};

/** The answer to a {@link ChatApproval}. */
export type ChatApprovalDecision = {
  allow: boolean;
  /** Shown to the agent when the call is denied. */
  message?: string;
  /** Replaces the tool's input when the person edited it before allowing. */
  updatedInput?: unknown;
};

/** A file or image the chat links to, as bytes. */
export type ChatFile = {
  blob: Blob;
  name?: string;
  mimeType?: string;
};

/** One custom slash command for the composer's `/` menu. `name` includes the slash. */
export type ChatSlashCommand = {
  name: string;
  description?: string;
  namespace?: string;
  /** Where the command is defined. Handed back to `expandCommand` unchanged. */
  path?: string;
  metadata?: Record<string, unknown>;
};

/** One skill for the `/` menu. `command` is what gets typed, with the slash. */
export type ChatSkill = {
  name: string;
  command: string;
  description?: string;
  scope: string;
  sourcePath?: string;
};

export type ChatCommandList = {
  commands: ChatSlashCommand[];
  skills: ChatSkill[];
};

/** What a custom command turns into: the text the chat sends as the message. */
export type ChatCommandExpansion = {
  content: string;
  /** True when the command's body runs shell commands, so the chat asks first. */
  hasBashCommands?: boolean;
};

/**
 * A message the composer queued while a turn was running, to be sent when the
 * session is next idle. `options` is what the composer sent along (model,
 * permission mode, ...) and `attachments` the descriptors of uploaded files.
 */
export type ChatQueuedMessage = {
  content: string;
  options?: Record<string, unknown>;
  attachments?: unknown[];
};

/** What `queueMessage` resolves to: the message that is now queued, and whether it was added to one already waiting. */
export type ChatQueueResult = {
  queuedMessage: ChatQueuedMessage;
  appended: boolean;
};

/**
 * What a failing `queueMessage` or `clearQueuedMessage` can throw. `code` and
 * `status` (an HTTP-like status) are passed on to the composer;
 * `QUEUED_MESSAGE_NOT_COMBINABLE` makes it show its own "cannot be combined" text.
 */
export type ChatQueueError = Error & { code?: string; status?: number };

export type ChatUnsubscribe = () => void;

/**
 * Everything `ChatView` needs from its host, with no transport baked in. The
 * host decides whether these methods call HTTP routes, a socket, or a
 * fixture. Every method takes the session id, so one adapter can serve any
 * number of views.
 *
 * Live updates: a turn is finished when the adapter pushes a message of kind
 * `complete`. The chat shows its working indicator from the moment the user
 * sends until that message arrives. Streamed text can be pushed as
 * `stream_delta` messages followed by `stream_end`, or as whole `text`
 * messages.
 */
export interface ChatAdapter {
  /** Loads one page of the session's messages. See {@link ChatLoadOptions} for paging. */
  loadMessages(sessionId: string, options?: ChatLoadOptions): Promise<ChatMessagePage>;

  /**
   * Starts delivering messages that arrive after the view mounted. The
   * returned function stops delivery. May return a promise for it.
   */
  subscribe(
    sessionId: string,
    onMessage: (message: ChatMessage) => void,
  ): ChatUnsubscribe | Promise<ChatUnsubscribe>;

  /** Sends the user's reply into the session. */
  sendMessage(sessionId: string, content: string, options?: ChatSendOptions): Promise<void>;

  /** Lists the session's tool calls that are still waiting for a decision. */
  listApprovals(sessionId: string): Promise<ChatApproval[]>;

  /** Allows or denies one pending tool call. */
  decideApproval(
    sessionId: string,
    requestId: string,
    decision: ChatApprovalDecision,
  ): Promise<void>;

  /** Reads a file or image the transcript links to. `path` is the string the message carries. */
  readFile(sessionId: string, path: string): Promise<ChatFile>;

  /** Interrupts the running turn. Optional: without it the stop button does nothing. */
  abort?(sessionId: string): Promise<void>;

  /** Lists the custom slash commands and skills for the `/` menu. Optional: without it the menu is empty. */
  listCommands?(sessionId: string): Promise<ChatCommandList>;

  /**
   * Expands a custom command and its arguments into the message to send.
   * Optional: without it a command the person picks shows a short error.
   */
  expandCommand?(
    sessionId: string,
    command: { name: string; path?: string; args: string[]; rawArgs: string },
  ): Promise<ChatCommandExpansion>;

  /**
   * Queues a message the composer sent while a turn was running, and resolves
   * with the message that is now queued. The host owns the queue and sends the
   * message when the session is next idle, so nothing is sent twice. A message
   * queued behind one already waiting is combined into it (`appended` is true).
   * Throw an error with a `code` (see {@link ChatQueueError}) to refuse one.
   * Optional: without it the composer shows "Failed to queue message".
   */
  queueMessage?(sessionId: string, message: ChatQueuedMessage): Promise<ChatQueueResult>;

  /** Removes the session's queued message (edited back into the composer or deleted). Optional, with `queueMessage`. */
  clearQueuedMessage?(sessionId: string): Promise<void>;

  /**
   * The message still waiting in the session's queue, or null once the host has sent it. The chat asks while its queued card is shown,
   * which is how the card learns that the message went out. Optional, with `queueMessage`.
   */
  getQueuedMessage?(sessionId: string): Promise<ChatQueuedMessage | null>;

  /**
   * The permission modes the host honours, in menu order, and the one a chat starts in. The mode switcher shows these for every
   * provider, and the picked mode reaches `sendMessage` as `options.permissionMode`. Optional: without it the switcher keeps CloudCLI's
   * own list, whose picks the host cannot save.
   */
  permissionModes?: { modes: string[]; default: string };
}
