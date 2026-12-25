/**
 * Where the chat's menus, dialogs, tooltips and lightbox render.
 *
 * CloudCLI portals them to `document.body`, which is outside `ChatView`'s
 * wrapper element, so the package styles, which only apply under the wrapper,
 * would not reach them. The `react-dom` shim sends those portals here
 * instead: one element that carries the same wrapper class.
 */
const HOST_ATTRIBUTE = 'data-chat-ui-portal';

let host: HTMLElement | null = null;
let holders = 0;
let dark = false;

function applyTheme() {
  host?.classList.toggle('dark', dark);
}

/** The portal element, created on first use and appended to `document.body`. */
export function getPortalHost(): HTMLElement {
  if (host && host.isConnected) return host;
  host = document.createElement('div');
  host.setAttribute(HOST_ATTRIBUTE, '');
  host.className = 'cui-root';
  applyTheme();
  document.body.appendChild(host);
  return host;
}

/** A mounted `ChatView` holds the portal element. The last one to release it removes it. */
export function holdPortalHost(): () => void {
  holders += 1;
  getPortalHost();
  return () => {
    holders -= 1;
    if (holders <= 0) {
      holders = 0;
      host?.remove();
      host = null;
    }
  };
}

/** Mirrors the most recently rendered view's theme onto the portal element. */
export function setPortalHostDark(isDark: boolean): void {
  dark = isDark;
  applyTheme();
}
