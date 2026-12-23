# @taskhub/chat-ui

CloudCLI's chat UI as a React component library. A host renders one agent session by passing a session id and a `ChatAdapter`. The package builds to a prebuilt `dist/` so the host never compiles CloudCLI source.

This folder is the only thing the fork adds. No CloudCLI file is edited, so merging a new upstream release never conflicts with it.

```tsx
import { ChatView } from '@taskhub/chat-ui';
import '@taskhub/chat-ui/style.css';

<div style={{ height: '100dvh' }}>
  <ChatView sessionId={id} adapter={adapter} theme="dark" />
</div>
```

`ChatView` fills its parent, so the parent needs a height. React and React DOM are peer dependencies (`^18.2.0 || ^19.0.0`). Everything else is bundled into `dist/`.

## Public API

`ChatView` props: `sessionId`, `adapter`, and optional `provider` (default `claude`), `title`, `showThinking`, `showRawParameters`, `sendByCtrlEnter`, `theme` (`light`, `dark`, `system`; default `system`), `onFileOpen`, `className`, `style`.

Types: `ChatAdapter` and its helper types, plus CloudCLI's own message types re-exported from `src/shared/types.ts` (`NormalizedMessage`, also exported as `ChatMessage`, `ChatAttachment`, `ChatImage`, `MemoryCitation`, `SubagentActivity`, `SubagentInfo`, `WorkflowInfo`, `LLMProvider`, `ThemeMode`).

## Adapter interface

Methods are async and transport-free. The host decides whether they call HTTP routes, a socket or a fixture. Every method takes the session id, so one adapter can serve any number of views.

```ts
interface ChatAdapter {
  loadMessages(sessionId: string, options?: { limit?: number | null; offset?: number }): Promise<ChatMessagePage>;
  subscribe(sessionId: string, onMessage: (message: ChatMessage) => void): ChatUnsubscribe | Promise<ChatUnsubscribe>;
  sendMessage(sessionId: string, content: string, options?: ChatSendOptions): Promise<void>;
  listApprovals(sessionId: string): Promise<ChatApproval[]>;
  decideApproval(sessionId: string, requestId: string, decision: ChatApprovalDecision): Promise<void>;
  readFile(sessionId: string, path: string): Promise<ChatFile>;
  abort?(sessionId: string): Promise<void>;
}

type ChatMessagePage = { messages: ChatMessage[]; total: number; hasMore: boolean };
type ChatSendOptions = { attachments?: ChatSendAttachment[]; model?: string; permissionMode?: string };
type ChatSendAttachment = { name: string; mimeType?: string; size?: number; data: Blob };
type ChatApproval = { requestId: string; toolName: string; input?: unknown; context?: unknown };
type ChatApprovalDecision = { allow: boolean; message?: string; updatedInput?: unknown };
type ChatFile = { blob: Blob; name?: string; mimeType?: string };
type ChatUnsubscribe = () => void;
```

The contract the chat relies on, which the types alone do not say:

- `loadMessages` pages from the end of the transcript, as CloudCLI's own route does. `offset: 0` is the newest `limit` messages, `offset: limit` the page before. `limit: null` asks for everything. Messages within a page are oldest first. `total` counts the whole session.
- A turn ends when the adapter pushes a message of kind `complete`. The working indicator runs from the moment the user sends until then. A `sendMessage` that rejects shows an error row and ends the turn.
- Streamed text can arrive as `stream_delta` messages closed by `stream_end`, or as whole `text` messages.
- `subscribe` should push `permission_request` messages (with `requestId`, `toolName`, `input`) as approvals appear, and `permission_resolved` when one is decided elsewhere. `listApprovals` is called once when the view mounts, to restore approvals that were already pending.
- `readFile` receives the path the message carries. Markdown images and linked files pass a path. Chat attachments pass the stored file name only.
- Attachments the user picks in the composer stay in memory. They reach `sendMessage` as `options.attachments`. Nothing is uploaded by the package.

## Aliases

The Vite config (`vite.shared.ts`, used by both the build and the tests) replaces these CloudCLI import paths with files in `src/aliases/`. Each is an exact match. Every other `@/...` import resolves to CloudCLI's real file under `../../src`.

| Import path | What CloudCLI uses it for | What the package provides |
|---|---|---|
| `@/shared/api` | The HTTP client behind about 30 endpoints. The chat uses it for history pages, file and image reads, uploads, model and capability lookups. | `api.providers.sessionMessages`, `api.readFileBlob`, `api.assets.*` answer from the adapter. `commands.list`, `providers.skills`, `providers.sessionActiveModel` answer with empty successes. Every other method, at any depth, resolves to a 501 `{ success: false }` response, which the chat's callers already handle. Voice functions do the same. `ApiRequestError`, `readApiJson`, `readApiErrorMessage`, `sessionMessagesUrl` are re-exported from CloudCLI's real file. |
| `@/shared/context/WebSocketContext` | The one socket that delivers every server frame and carries every request frame. | `WebSocketProvider` and `useWebSocket` with the same shape. Adapter messages are dispatched as frames. The frames `chat.subscribe`, `chat.send`, `chat.permission-response` and `chat.abort` become adapter calls. Steering, editing, side questions and task controls are dropped. |
| `@/modules/task-master` | `useTasksSettings`, and a banner in the empty state. | Tasks read as disabled. The banner renders nothing. |
| `@/modules/command-palette` | `usePaletteOps`, `usePaletteOpsRegister`. | No-op hooks. |
| `@/modules/plugins` | `useOptionalPlugins`, `findToolRendererPlugin`, `PluginToolRenderer`. | No plugins. No tool matches a plugin renderer. |
| `@/modules/code-editor` | `MermaidDiagram`, for mermaid code blocks. | Re-exports only the real `MermaidDiagram`, so CodeMirror and the editor are not bundled. |
| `@/shared/context/ThemeContext` | `useTheme`, called by `MermaidDiagram` and the shared `DarkModeToggle`. | Not one of the six the design lists. See "Deviations from the brief" below. |

Two more resolution rules live in `vite.shared.ts`:

- A bare import from a CloudCLI file (`react-markdown`, `lucide-react`) resolves from this package's `node_modules`, not from CloudCLI's. That gives one copy of every dependency, and the React 19 the test runs on, and the build does not need CloudCLI's own `npm install`.
- `react-dom` imported by a CloudCLI file resolves to `src/aliases/react-dom.ts`, which re-exports everything and redirects `createPortal(..., document.body)` to the package's own portal element. CloudCLI portals its menus, dialogs, tooltips and image lightbox to `document.body`, which is outside the wrapper, so without this they would render unstyled. Bundled libraries and the host keep the real `react-dom`.

## Styles

Tailwind preflight is off (`corePlugins.preflight: false`), so the package never resets the host's elements. `src/styles.css` imports CloudCLI's `index.css` and KaTeX's stylesheet, and `postcss-scope.js` then confines every rule to `.cui-root`:

- `:root` and `body` become `.cui-root`, and `.dark ...` becomes `.cui-root.dark ...`.
- `html`, `#root` and `body.pwa-mode ...` are dropped. They describe CloudCLI's page shell.
- Everything else is prefixed with `.cui-root `.

`ChatView` renders `<div class="cui-root cui-view">` and puts `dark` on it for the dark theme. The portal element also carries `cui-root`. The built stylesheet has 1515 rules and none is unscoped, which was checked by parsing `dist/chat-ui.css`.

What CSS cannot scope: `@keyframes` and `@font-face` names are global (`spin`, `shimmer`, the `KaTeX_*` families). CloudCLI's keyframes are the standard Tailwind ones, so a collision with a host that defines the same name is cosmetic.

KaTeX's fonts are emitted as woff2 files under `dist/assets/`. Vite would otherwise base64 them into the stylesheet in library mode.

## Build and test

```
npm install        # once, in this folder. Does not need CloudCLI's own npm install.
npm run build      # vite build: dist/index.js, dist/chunks/, dist/chat-ui.css, dist/assets/, dist/index.d.ts
npm test           # vitest run, jsdom, React 19
npm run typecheck  # tsc over the package and the CloudCLI files it compiles
```

CloudCLI's root `.gitignore` ignores every `dist/`. This package's own `.gitignore` re-includes its `dist/`, because the host depends on the prebuilt output through a submodule pin. Rebuild and commit `dist/` whenever the package or the pinned CloudCLI code changes.

The render test (`test/chat-view.test.tsx`) mounts `ChatView` with a fixture adapter holding a handwritten transcript in CloudCLI's types. It asserts a user message, an assistant message, a collapsed Bash call and a collapsed Edit call holding a diff with a removed and an added line. It also covers the reply, approval and live-message round trips, theming, the portal element, and what markdown does with raw HTML.

It is not vacuous. A test mounts an adapter with no messages and asserts the same checks throw and the empty state shows. Another copies the rendered markup out of the wrapper and asserts they throw for the missing `.cui-root`. A third drops the Edit and asserts they throw. Run once against React 18.3.1 as well (`npm install --no-save react@18.3.1 react-dom@18.3.1`): every test passes except the one that asserts React 19, as it should.

`npm run typecheck` ignores eight known errors, all in CloudCLI files and all the same one: CloudCLI is written against the React 18 types, where `useRef<T>(null)` is a `RefObject<T>`, and React 19's types make it `RefObject<T | null>`. It changes nothing at runtime.

## Findings

These answer the open questions in the design doc.

### Globals touched by shared code (open question 3)

The chat code makes no `fetch`, `WebSocket` or `EventSource` call of its own, reads no `window.location`, cookies or auth token, and has no `process.env`. `dist/` contains none of those strings from CloudCLI, and none of CloudCLI's real API client. The one `import.meta.env` read (`IS_PLATFORM` in `@/shared/utils`) is replaced by Vite at build time.

`ChatView` mounts four providers: the aliased theme and WebSocket providers, and CloudCLI's real `UiPreferencesProvider` and `SessionProtectionProvider`. `SessionProtectionProvider` polls `api.runningSessions()` every five seconds, which the alias answers with a 501, so it never syncs.

What it does touch outside its wrapper:

- `localStorage`, under these keys: `user-preferences` (mirror of CloudCLI's server-side preferences), `chat-drafts`, `chat-input-history`, `model-groups-collapsed`, `notificationSoundEnabled`, `voiceConfig` (read only), `<provider>-model`, `<provider>-effort`, `permissionMode-<sessionId>` and `permissionMode-last-<provider>`. All are same-origin with the host. Two views on one origin share drafts and input history by design.
- `document.documentElement.style`: `useChatFontFamily` sets or removes the CSS variable `--chat-font-family` on `<html>`. It removes it when the user has not chosen a chat font, so a host that defines that variable itself would lose it. The variable is only read by the chat's own classes.
- `document.title`: a completed turn prefixes `[Done] ` for two seconds or until the user returns to the tab.
- `document.body.style.overflow`: CloudCLI's `Dialog` sets it to `hidden` while a dialog is open and restores it.
- `document.body`: the portal element described above is appended, and removed when the last view unmounts.
- Window and document listeners (keydown, focus, visibilitychange, click, resize), all added and removed by their components.
- `AudioContext`: a completed turn or a new approval plays a short tone when `notificationSoundEnabled` is on.
- i18next: `@/modules/i18n/config` initializes the global i18next instance, registers it with `initReactI18next`, prints i18next's Locize notice with `console.log` once, and writes `userLanguage` through the preference mirror when the language changes. A host that also uses react-i18next shares that global instance.
- `ThemeContext` is the reason for the extra alias. The real provider writes the `dark` class and `theme-color` meta tag onto the host document.

No CloudCLI file needs a patch for any of these.

### Bundle size (open question 5)

Measured on the build above, gzip level 9, over the files `dist/index.js` loads eagerly:

| | raw | gzip |
|---|---|---|
| Eager JS (`index.js` and `chunks/index-*.js`) | 3188 KB | 863 KB |
| `chat-ui.css` | 148 KB | 22 KB |
| Eager total | | about 885 KB |
| Lazy JS: mermaid and its diagram chunks, 56 files, loaded on first diagram | 4290 KB | 1008 KB |
| KaTeX fonts, 20 woff2 files, loaded when math renders | 254 KB | already compressed |

Inside the eager chunk, by rendered size: CloudCLI's i18n module 1133 KB (all fifteen languages and their JSON, because the config imports every locale), CloudCLI's chat module 694 KB, KaTeX 585 KB, refractor and prismjs 259 KB, tailwind-merge 108 KB, the markdown pipeline (micromark, mdast, unified, remark) about 400 KB.

The largest cut available without touching CloudCLI is a sixth alias for `@/modules/i18n/config` that loads English only, which would remove most of the 1133 KB. The design says to use i18n as is, so that is task 02's call.

### Markdown and raw HTML (open question 6)

CloudCLI's renderer is `react-markdown` with `remark-gfm`, `remark-math`, `remark-breaks` and `rehype-katex`. `rehype-raw` is not imported anywhere in the chat code and there is no `dangerouslySetInnerHTML` in it. Raw HTML in message content is not rendered. It is shown as literal text, so `<script>`, `<img onerror>`, `<b>` and `<a href="javascript:...">` produce no element and run nothing. A markdown link with a `javascript:` URL loses its `href`. Both are asserted in the test. KaTeX output and mermaid SVG are inserted as HTML, but both come from libraries given the message text, not from the message's own markup (mermaid runs at `securityLevel: 'strict'`).

One export path builds HTML from messages (`buildTranscriptHtml`, behind the Export menu). It was not audited for escaping. It produces a downloaded file, not page content.

## Deviations from the brief

- An extra alias, `@/shared/context/ThemeContext`. The brief says every other import resolves to CloudCLI's real files. The real `ThemeProvider` is the only way to supply `useTheme`, and it mutates the host document (`dark` class on `<html>`, `theme-color` meta). The alias reports the theme `ChatView` was given and leaves the host alone. The other way to meet the letter of the brief is to mount the real provider and accept that.
- Unserved API methods resolve to a 501 response rather than rejecting. The design says rejected no-op. A resolved failure is what CloudCLI's callers check (`response.ok`, `body.success`), and a rejection would surface as unhandled rejections from callers that do not catch.
- `react-dom` and the resolver plugin are extra moving parts in `vite.shared.ts`, needed for portals and for one copy of React.

## Patches to CloudCLI files

None. Nothing outside `packages/chat-ui/` is changed.

## Bumping CloudCLI

1. Merge the new upstream release tag into the `taskhub` branch.
2. Re-copy the `theme` block of `tailwind.config.js` from CloudCLI's. It cannot be imported (it calls `require` inside an ES module).
3. `npm run typecheck`. New errors mean an upstream signature changed. The usual causes are a new method on `api` that the chat now calls, a changed `ServerEvent` or `NormalizedMessage` shape, or a new import from one of the six aliased modules.
4. `npm test`, then `npm run build`.
5. Check that every import of an aliased module is still covered: new named exports from `@/modules/task-master`, `command-palette`, `plugins` and `code-editor` must exist in the alias files, or the build fails with a missing export.

## Limits

- Chat attachments name their file without a session, so `assets.image` and `assets.file` ask the most recently mounted view's adapter. With one view mounted that is exact.
- The package reports every session as idle at mount. A turn already running when the view mounts shows as idle until the adapter pushes a `status` message or a `complete`.
- No terminal view, no editing of sent messages, no forking, no scheduled messages, no voice, no model picker data. The composer shows CloudCLI's fallback permission modes and models, since capabilities and model lists are unavailable.
- `buildTranscriptHtml` imports `react-dom/server` with a dynamic `import()`. A Next 15 app may object to that import in a client component. Task 02 should check it.
