// Built into dist/chat-ui.css. The host imports it as `@taskhub/chat-ui/style.css`.
import './styles.css';

export { ChatView } from './ChatView';
export type { ChatViewProps } from './ChatView';

export type {
  ChatAdapter,
  ChatApproval,
  ChatApprovalDecision,
  ChatCommandExpansion,
  ChatCommandList,
  ChatFile,
  ChatLoadOptions,
  ChatMessage,
  ChatMessageKind,
  ChatMessagePage,
  ChatQueueError,
  ChatQueuedMessage,
  ChatQueueResult,
  ChatSendAttachment,
  ChatSendOptions,
  ChatSkill,
  ChatSlashCommand,
  ChatUnsubscribe,
} from './adapter';

// CloudCLI's own message types, re-exported so a translator can build them.
export type {
  ChatAttachment,
  ChatImage,
  LLMProvider,
  MemoryCitation,
  NormalizedMessage,
  SubagentActivity,
  SubagentInfo,
  ThemeMode,
  WorkflowInfo,
} from '@/shared/types';
