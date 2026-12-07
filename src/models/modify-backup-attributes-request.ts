import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyBackupAttributesRequest = {
  /**
   * The identifier (ID) of the backup to modify. To find the ID of a backup, use the
   * DescribeBackups operation.
   */
  backupId: string;
  /**
   * Specifies whether the service should exempt a backup from the retention policy for the cluster.
   * True exempts a backup from the retention policy. False means the service applies the backup
   * retention policy defined at the cluster.
   */
  neverExpires: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyBackupAttributesRequestSchema: Schema<ModifyBackupAttributesRequest> =
  s.object<ModifyBackupAttributesRequest>(
    {
      backupId: s.string(),
      neverExpires: s.boolean(),
      _keysMap: {
        backupId: "BackupId",
        neverExpires: "NeverExpires",
      },
    },
    { additionalProperties: s.json() },
  );
