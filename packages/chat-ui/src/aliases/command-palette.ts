/**
 * Replaces `@/modules/command-palette`. The embedded chat has no palette, so
 * the operations it asks for do nothing and registering one is a no-op.
 */
export type PaletteOps = {
  openFile: (path: string) => void;
  openFileInEditor: (path: string, line?: number | null) => void;
  openDirectory: (path: string) => void;
  openSettings: (tab?: string) => void;
  refreshProjects: () => Promise<void> | void;
  insertComposerText: (text: string) => void;
};

const NO_OPS: PaletteOps = {
  openFile: () => undefined,
  openFileInEditor: () => undefined,
  openDirectory: () => undefined,
  openSettings: () => undefined,
  refreshProjects: () => undefined,
  insertComposerText: () => undefined,
};

export function usePaletteOps(): PaletteOps {
  return NO_OPS;
}

export function usePaletteOpsRegister(_partial: Partial<PaletteOps>): void {
  // Nothing consumes registered operations here.
}
