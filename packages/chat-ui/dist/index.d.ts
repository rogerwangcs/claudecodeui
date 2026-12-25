import { CSSProperties } from 'react';
import { JSX as JSX_2 } from 'react';

/** Where a background task — a spawned agent, a workflow run or a backgrounded command — stands: `stopped` is one whose session process ended before it reported, so no outcome exists and none is coming. */
declare type BackgroundTaskStatus = 'running' | 'completed' | 'failed' | 'stopped';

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
export declare interface ChatAdapter {
    /** Loads one page of the session's messages. See {@link ChatLoadOptions} for paging. */
    loadMessages(sessionId: string, options?: ChatLoadOptions): Promise<ChatMessagePage>;
    /**
     * Starts delivering messages that arrive after the view mounted. The
     * returned function stops delivery. May return a promise for it.
     */
    subscribe(sessionId: string, onMessage: (message: ChatMessage) => void): ChatUnsubscribe | Promise<ChatUnsubscribe>;
    /** Sends the user's reply into the session. */
    sendMessage(sessionId: string, content: string, options?: ChatSendOptions): Promise<void>;
    /** Lists the session's tool calls that are still waiting for a decision. */
    listApprovals(sessionId: string): Promise<ChatApproval[]>;
    /** Allows or denies one pending tool call. */
    decideApproval(sessionId: string, requestId: string, decision: ChatApprovalDecision): Promise<void>;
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
    expandCommand?(sessionId: string, command: {
        name: string;
        path?: string;
        args: string[];
        rawArgs: string;
    }): Promise<ChatCommandExpansion>;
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
    permissionModes?: {
        modes: string[];
        default: string;
    };
}

/** A tool call waiting for a yes or no. */
export declare type ChatApproval = {
    requestId: string;
    toolName: string;
    /** The tool's input, shown to the person deciding. */
    input?: unknown;
    /** Extra context the host wants shown with the request. */
    context?: unknown;
};

/** The answer to a {@link ChatApproval}. */
export declare type ChatApprovalDecision = {
    allow: boolean;
    /** Shown to the agent when the call is denied. */
    message?: string;
    /** Replaces the tool's input when the person edited it before allowing. */
    updatedInput?: unknown;
};

/** A non-image file attached to a chat message, described by its path in the server-managed attachment store plus display metadata so it can be listed and downloaded. */
export declare type ChatAttachment = {
    /** Absolute path inside the server-managed chat attachment store. */
    path?: string;
    name?: string;
    mimeType?: string;
    size?: number;
};

/** What a custom command turns into: the text the chat sends as the message. */
export declare type ChatCommandExpansion = {
    content: string;
    /** True when the command's body runs shell commands, so the chat asks first. */
    hasBashCommands?: boolean;
};

export declare type ChatCommandList = {
    commands: ChatSlashCommand[];
    skills: ChatSkill[];
};

/** A file or image the chat links to, as bytes. */
export declare type ChatFile = {
    blob: Blob;
    name?: string;
    mimeType?: string;
};

/** A chat attachment that is an image, extending ChatAttachment with the inline base64 data URL that Claude history uses when no stored path is available. */
export declare type ChatImage = {
    /** Inline data URL (Claude history stores image attachments as base64). */
    data?: string;
} & ChatAttachment;

/**
 * How `loadMessages` pages. Pages count from the end of the transcript: an
 * `offset` of 0 is the newest `limit` messages, an `offset` of `limit` the
 * page before it. A `limit` of null asks for the whole transcript.
 */
export declare type ChatLoadOptions = {
    limit?: number | null;
    offset?: number;
};

/**
 * One message of a session's transcript, in CloudCLI's own wire shape. An
 * adapter returns these from `loadMessages` and pushes them through
 * `subscribe`; the chat renders them as is.
 */
export declare type ChatMessage = NormalizedMessage;

/** The kinds a message can have (`text`, `tool_use`, `tool_result`, `stream_delta`, `complete`, ...). */
export declare type ChatMessageKind = NormalizedMessage['kind'];

/** One page of a session's messages, oldest first within the page. */
export declare type ChatMessagePage = {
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
 * A message the composer queued while a turn was running, to be sent when the
 * session is next idle. `options` is what the composer sent along (model,
 * permission mode, ...) and `attachments` the descriptors of uploaded files.
 */
export declare type ChatQueuedMessage = {
    content: string;
    options?: Record<string, unknown>;
    attachments?: unknown[];
};

/**
 * What a failing `queueMessage` or `clearQueuedMessage` can throw. `code` and
 * `status` (an HTTP-like status) are passed on to the composer;
 * `QUEUED_MESSAGE_NOT_COMBINABLE` makes it show its own "cannot be combined" text.
 */
export declare type ChatQueueError = Error & {
    code?: string;
    status?: number;
};

/** What `queueMessage` resolves to: the message that is now queued, and whether it was added to one already waiting. */
export declare type ChatQueueResult = {
    queuedMessage: ChatQueuedMessage;
    appended: boolean;
};

export declare type ChatSendAttachment = {
    name: string;
    mimeType?: string;
    size?: number;
    /** The file bytes. */
    data: Blob;
};

/** What the composer sends. `content` is the typed text. */
export declare type ChatSendOptions = {
    /** Files the user attached, already read into memory. */
    attachments?: ChatSendAttachment[];
    /** The model the composer had selected, when the host exposes one. */
    model?: string;
    /** The permission mode the composer had selected. */
    permissionMode?: string;
};

/** One skill for the `/` menu. `command` is what gets typed, with the slash. */
export declare type ChatSkill = {
    name: string;
    command: string;
    description?: string;
    scope: string;
    sourcePath?: string;
};

/** One custom slash command for the composer's `/` menu. `name` includes the slash. */
export declare type ChatSlashCommand = {
    name: string;
    description?: string;
    namespace?: string;
    /** Where the command is defined. Handed back to `expandCommand` unchanged. */
    path?: string;
    metadata?: Record<string, unknown>;
};

export declare type ChatUnsubscribe = () => void;

/**
 * CloudCLI's chat for one agent session: the transcript, the composer and the
 * tool approvals. It renders inside one wrapper element, which carries every
 * style the package adds, and needs a parent with a height.
 */
export declare function ChatView({ sessionId, adapter: hostAdapter, provider, title, showThinking, showRawParameters, sendByCtrlEnter, theme, onFileOpen, composerDisabledReason, className, style, }: ChatViewProps): JSX_2.Element;

export declare type ChatViewProps = {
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

/** Identity and lifecycle of one spawned subagent as the backend reports it; present on the tool call that spawned the agent and used to draw its container header. */
/**
 * A compaction, as the transcript records it.
 *
 * `running` is the status the CLI sends when it starts compacting, `done` the
 * boundary it sends when it has, `failed` a compaction that did not finish.
 * The token counts and duration only come with a boundary.
 */
declare type CompactionInfo = {
    phase: 'running' | 'done' | 'failed';
    trigger?: 'manual' | 'auto';
    preTokens?: number;
    postTokens?: number;
    durationMs?: number;
    error?: string | null;
};

/** Identifies which coding-agent CLI backs a session, project selection or model list. */
export declare type LLMProvider = 'claude' | 'cursor' | 'codex' | 'opencode';

/** One stored memory an assistant reply drew on, naming the file and line range read plus what was taken from it, shown as a footnote under the reply so a memory-derived claim stays traceable. */
export declare type MemoryCitation = {
    /** File and line range that was read, e.g. `MEMORY.md:137-142`. */
    source: string;
    /** What the reply took from that range, when the provider states it. */
    note?: string;
};

/** Discriminator on NormalizedMessage naming which kind of transcript event it carries — plain text, tool use or result, thinking, stream delta or end, error, completion, status, permission request/resolution/cancellation, session creation, interactive prompt, or task notification. */
declare type MessageKind =
| 'text'
| 'tool_use'
| 'tool_result'
| 'thinking'
| 'stream_delta'
| 'stream_end'
| 'error'
| 'complete'
| 'status'
| 'permission_request'
| 'permission_resolved'
| 'permission_cancelled'
| 'session_created'
| 'history_truncated'
| 'task_notification'
| 'task_status';

/** A provider-agnostic transcript event as normalized by the backend adapters, with all kind-specific fields kept flat; it is the shape the session store holds and that chat converts into ChatMessage for rendering, so treat it as the wire contract rather than a view model. */
export declare type NormalizedMessage = {
    id: string;
    /**
     * The provider's own id for the transcript row behind this message, when the
     * provider has stable per-row identity (today: Claude). Sent back as the
     * anchor for "edit this message" and "fork from here".
     */
    transcriptAnchorId?: string;
    /**
     * Set only on the client-side optimistic echo of an edited message, naming
     * the anchor that echo replaces. Never sent by the backend.
     *
     * The truncation that follows an edit clears every live row, because they
     * belonged to the turn being replaced. This tag is what tells the store the
     * replacement itself is not one of them.
     */
    replacesAnchorId?: string;
    /**
     * How many persisted rows survived the cut this echo was sent for, stamped
     * when the truncation is applied.
     *
     * The echo is retired once the provider persists it, and that is decided by
     * matching text and attachments inside a time window. That is enough until a
     * rewind re-stamps the surviving turns — a provider that has to branch
     * writes the copy with the timestamps of the copy — because an earlier turn
     * with the same words then sits inside the window and retires the message
     * the user just sent. The replacement can only be a row that was not there
     * when the cut was made, so this is where those rows begin.
     */
    replacesAfterRowCount?: number;
    sessionId: string;
    timestamp: string;
    provider: LLMProvider;
    kind: MessageKind;
    /**
     * Per-run monotonic sequence number assigned by the backend to live
     * websocket events. Used to compute `lastSeq` for `chat.subscribe` replay;
     * REST history messages do not carry it.
     */
    seq?: number;

    // kind-specific fields (flat for simplicity)
    role?: 'user' | 'assistant';
    content?: string;
    /**
     * The model that answered this turn, as the backend read it off the
     * provider's own record of the row (today: Claude's `message.model`). Never
     * set on a user turn — no provider records which model a request went out
     * with — and never a placeholder the provider synthesized.
     */
    model?: string;
    /**
     * Mirrors optional transcript metadata from the server.
     *
     * These fields are currently used by Claude history normalization so local
     * slash commands, local stdout, and compact summaries do not disappear when
     * the session store hydrates from REST history.
     */
    displayText?: string;
    commandName?: string;
    commandMessage?: string;
    commandArgs?: string;
    isLocalCommand?: boolean;
    isLocalCommandStdout?: boolean;
    isCompactSummary?: boolean;
    /** Set by the provider on the row that stands in for a compaction. */
    compact?: CompactionInfo;
    /** Set by the server on the row marking where the session's context was cleared. */
    contextCleared?: boolean;
    images?: Array<{ path?: string; data?: string; name?: string }>;
    files?: Array<{ path?: string; name?: string; mimeType?: string; size?: number }>;
    toolName?: string;
    toolInput?: unknown;
    toolId?: string;
    toolResult?: { content: string; isError: boolean; toolUseResult?: unknown } | null;
    /** A `tool_result` row's structured output — a launch acknowledgement's task id and metadata, a search's file list. */
    toolUseResult?: unknown;
    isError?: boolean;
    text?: string;
    tokens?: number;
    canInterrupt?: boolean;
    tokenBudget?: unknown;
    requestId?: string;
    input?: unknown;
    context?: unknown;
    newSessionId?: string;
    status?: string;
    summary?: string;
    exitCode?: number;
    actualSessionId?: string;
    parentToolUseId?: string;
    /** Timeline of a spawned subagent's work, attached by the backend to the tool call that spawned it. */
    subagentTools?: SubagentActivity[];
    /** Identity and lifecycle of that subagent. */
    subagent?: SubagentInfo;
    /** The workflow run a `Workflow` call launched, attached by the backend from the run's journal. */
    workflow?: WorkflowInfo;
    /** Stored memory this reply drew on, when the provider reports it. */
    memoryCitations?: MemoryCitation[];
    isFinal?: boolean;
    // Cursor-specific ordering
    sequence?: number;
    rowid?: number;
    /**
     * `task_status` fields: one live lifecycle event of a background task.
     * `toolUseId` names the call that launched it and is absent on `updated`,
     * which is keyed by `taskId` alone; `status` and `summary` above carry the
     * event's own.
     */
    event?: 'started' | 'progress' | 'updated' | 'notification';
    taskId?: string;
    toolUseId?: string;
    taskType?: string;
    workflowName?: string;
    description?: string;
    usage?: TaskUsage;
    outputFile?: string;
    /** A workflow's `progress` only: where each agent the run spawned stands. */
    agents?: WorkflowAgentProgress[];
};

/** One entry in a subagent's recorded timeline, normalized by the backend from either provider's transcript; `kind` decides whether the tool fields or `content` carry the entry, so read only the set that matches. */
export declare type SubagentActivity = {
    kind: 'tool' | 'text' | 'thinking';
    timestamp?: string;
    toolId?: string;
    toolName?: string;
    toolInput?: unknown;
    toolResult?: ToolResult | null;
    content?: string;
};

export declare type SubagentInfo = {
    id: string;
    name?: string;
    type?: string;
    description?: string;
    /** `stopped` is a background agent whose session process ended before it reported: no outcome exists and none is coming. */
    status: BackgroundTaskStatus;
    model?: string;
    /** Total entries the agent recorded, which exceeds the received timeline when a long run was truncated for transport. */
    activityCount?: number;
};

/** What a background task has spent so far — tokens, tool calls and wall time — as the CLI reports it while the task runs and when it ends. */
declare type TaskUsage = {
    totalTokens: number;
    toolUses: number;
    durationMs: number;
};

/**
 * The colour theme the user selected, persisted as the `theme` preference.
 *
 * `light` and `dark` pin the appearance; `system` follows the operating
 * system's light/dark setting and keeps following it while the app is open.
 * `system` is the default, and is also what an unrecognised stored value
 * resolves to.
 */
export declare type ThemeMode = 'light' | 'dark' | 'system';

/** The result returned for a tool call, carrying its content, error flag, timestamp and any provider-specific extras that the tool renderers read. */
declare type ToolResult = {
    content?: unknown;
    isError?: boolean;
    timestamp?: string | number | Date;
    toolUseResult?: unknown;
    [key: string]: unknown;
};

/** One agent a workflow run spawned, as its journal records it: the label and phase the script gave it (older scripts gave neither) and whether it has finished. */
declare type WorkflowAgentInfo = {
    id: string;
    label?: string;
    phase?: string;
    /** `stopped` is an agent the journal never settled although the run itself has — abandoned by a stop or a resume that re-ran the step. */
    status: 'running' | 'completed' | 'failed' | 'stopped';
};

/**
 * Where one agent of a running workflow stands, as the SDK reports it on the
 * run's progress events. An entry with no `agentId` is a slot the script has
 * queued but not yet started, identified by `index` alone; `lastToolName` and
 * `lastToolSummary` are the agent's own latest tool call.
 */
declare type WorkflowAgentProgress = {
    index: number;
    label?: string;
    /** The title of the script phase the agent runs under, when it has one. */
    phase?: string;
    agentId?: string;
    model?: string;
    state: 'queued' | 'running' | 'done' | 'failed';
    startedAt?: number;
    lastToolName?: string;
    lastToolSummary?: string;
    promptPreview?: string;
    tokens?: number;
    toolCalls?: number;
    durationMs?: number;
    resultPreview?: string;
};

/** A `Workflow` call's run as the backend read it from disk; `stopped` is a run whose session process ended before it reported, and an empty agent list is a run that left no journal behind. */
export declare type WorkflowInfo = {
    runId: string;
    name: string;
    description?: string;
    status: BackgroundTaskStatus;
    agents: WorkflowAgentInfo[];
    agentCounts: { total: number; completed: number; failed: number; running: number; stopped: number };
    scriptPath?: string;
};

export { }
