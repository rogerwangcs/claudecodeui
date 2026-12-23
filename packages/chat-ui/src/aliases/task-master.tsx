/**
 * Replaces `@/modules/task-master`. The embedded chat has no TaskMaster, so
 * tasks read as disabled and the banner renders nothing.
 */
import type { Dispatch, SetStateAction } from 'react';

type TasksSettings = {
  tasksEnabled: boolean;
  setTasksEnabled: Dispatch<SetStateAction<boolean>>;
  toggleTasksEnabled: () => void;
  isTaskMasterInstalled: boolean | null;
  isTaskMasterReady: boolean | null;
  installationStatus: null;
  isCheckingInstallation: boolean;
};

const DISABLED: TasksSettings = {
  tasksEnabled: false,
  setTasksEnabled: () => undefined,
  toggleTasksEnabled: () => undefined,
  isTaskMasterInstalled: false,
  isTaskMasterReady: false,
  installationStatus: null,
  isCheckingInstallation: false,
};

export const useTasksSettings = (): TasksSettings => DISABLED;

export function NextTaskBanner(_props: Record<string, unknown>) {
  return null;
}
