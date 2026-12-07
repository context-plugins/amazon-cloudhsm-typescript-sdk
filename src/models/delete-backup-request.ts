import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteBackupRequest = {
  /**
   * The ID of the backup to be deleted. To find the ID of a backup, use the DescribeBackups
   * operation.
   */
  backupId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBackupRequestSchema: Schema<DeleteBackupRequest> = s.object<DeleteBackupRequest>(
  {
    backupId: s.string(),
    _keysMap: {
      backupId: "BackupId",
    },
  },
  { additionalProperties: s.json() },
);
