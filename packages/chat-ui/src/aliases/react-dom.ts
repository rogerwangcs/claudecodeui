/**
 * Stands in for `react-dom` for CloudCLI's own source files only (the Vite
 * config resolves it per importer, so bundled libraries and the host keep the
 * real one). The one difference is `createPortal`: a portal aimed at
 * `document.body` goes to the package's portal element, which carries the
 * styles. See `portal.ts`.
 */
import { createPortal as reactCreatePortal } from 'react-dom';
import type { ReactNode } from 'react';

import { getPortalHost } from '../portal';

export * from 'react-dom';

export function createPortal(children: ReactNode, container: Element | DocumentFragment, key?: string | null) {
  const target = typeof document !== 'undefined' && container === document.body ? getPortalHost() : container;
  return reactCreatePortal(children, target, key);
}
