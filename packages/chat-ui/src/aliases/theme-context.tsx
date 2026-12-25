/**
 * Replaces `@/shared/context/ThemeContext`.
 *
 * An addition to the six aliases the design lists. CloudCLI's real provider
 * writes a `dark` class and the `theme-color` meta tag onto the host
 * document, and writes the choice to the server. A component that sits in
 * someone else's page must not do either. This one only reports the theme
 * `ChatView` was given. `ChatView` applies the `dark` class to its own
 * wrapper element.
 *
 * Needed because the chat's mermaid renderer and the shared DarkModeToggle
 * call `useTheme`, which throws without a provider.
 */
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

import type { ThemeMode } from '@/shared/types';

export type ThemeContextValue = {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

/** Whether the OS asks for a dark appearance. False when it cannot tell. */
const prefersDark = (): boolean =>
  typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-color-scheme: dark)').matches);

/** Resolves a mode to light or dark. Exported so `ChatView` can put the class on its wrapper. */
export function useResolvedDarkMode(mode: ThemeMode): boolean {
  const [systemDark, setSystemDark] = useState(prefersDark);
  useEffect(() => {
    if (mode !== 'system' || typeof window === 'undefined' || !window.matchMedia) return undefined;
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => setSystemDark(event.matches);
    setSystemDark(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, [mode]);
  return mode === 'system' ? systemDark : mode === 'dark';
}

export const ThemeProvider = ({ mode, children }: { mode: ThemeMode; children: ReactNode }) => {
  const isDarkMode = useResolvedDarkMode(mode);
  const value = useMemo<ThemeContextValue>(
    () => ({
      isDarkMode,
      themeMode: mode,
      // The view's theme is the host's to choose, so the chat cannot change it.
      toggleDarkMode: () => undefined,
      setThemeMode: () => undefined,
    }),
    [isDarkMode, mode],
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};
