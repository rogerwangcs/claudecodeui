/**
 * Replaces `@/modules/plugins`. The embedded chat has no plugins, so none are
 * reported, no tool matches a plugin renderer, and the renderer itself, which
 * is never reached without a match, shows its fallback.
 */
import type { ReactNode } from 'react';

import type { Plugin } from '@/shared/types';

const NO_PLUGINS: Plugin[] = [];

export function useOptionalPlugins(): Plugin[] {
  return NO_PLUGINS;
}

export function findToolRendererPlugin(_plugins: Plugin[], _toolName: string): Plugin | null {
  return null;
}

type PluginToolRendererProps = {
  fallback?: ReactNode;
  [key: string]: unknown;
};

export default function PluginToolRenderer({ fallback }: PluginToolRendererProps) {
  return <>{fallback ?? null}</>;
}

export { PluginToolRenderer };
