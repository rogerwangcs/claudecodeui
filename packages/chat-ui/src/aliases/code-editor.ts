/**
 * Replaces `@/modules/code-editor`. The chat uses one thing from it, the
 * mermaid diagram renderer, so this re-exports the real component by relative
 * path and leaves the editor, the sidebar and CodeMirror out of the bundle.
 */
export { default as MermaidDiagram } from '../../../../src/modules/code-editor/markdown/MermaidDiagram';
