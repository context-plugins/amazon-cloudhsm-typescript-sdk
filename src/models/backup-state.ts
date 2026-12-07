import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the backup. */
export const BackupState = {
  CreateInProgress: "CREATE_IN_PROGRESS",
  Ready: "READY",
  Deleted: "DELETED",
  PendingDeletion: "PENDING_DELETION",
} as const;
export type BackupState = (typeof BackupState)[keyof typeof BackupState] | (string & {});

export const backupStateSchema: EnumSchema<BackupState> = s.enumOf<BackupState>(BackupState);
