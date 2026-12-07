import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { backupStateSchema, type BackupState } from "./backup-state.js";
import { modeSchema, type Mode } from "./mode.js";
import { tagSchema, type Tag } from "./tag.js";

export type Backup = {
  /** The identifier (ID) of the backup. */
  backupId: string;
  /** The Amazon Resource Name (ARN) of the backup. */
  backupArn?: string;
  /** The state of the backup. */
  backupState?: BackupState;
  /** The identifier (ID) of the cluster that was backed up. */
  clusterId?: string;
  /** The date and time when the backup was created. */
  createTimestamp?: Date;
  /** The date and time when the backup was copied from a source backup. */
  copyTimestamp?: Date;
  /**
   * Specifies whether the service should exempt a backup from the retention policy for the cluster.
   * True exempts a backup from the retention policy. False means the service applies the backup
   * retention policy defined at the cluster.
   */
  neverExpires?: boolean;
  /** The AWS Region that contains the source backup from which the new backup was copied. */
  sourceRegion?: string;
  /** The identifier (ID) of the source backup from which the new backup was copied. */
  sourceBackup?: string;
  /**
   * The identifier (ID) of the cluster containing the source backup from which the new backup was
   * copied.
   */
  sourceCluster?: string;
  /** The date and time when the backup will be permanently deleted. */
  deleteTimestamp?: Date;
  /** The list of tags for the backup. */
  tagList?: Tag[];
  /** The HSM type used to create the backup. */
  hsmType?: string;
  /** The mode of the cluster that was backed up. */
  mode?: Mode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const backupSchema: Schema<Backup> = s.object<Backup>(
  {
    backupId: s.string(),
    backupArn: s.optional(s.string()),
    backupState: s.optional(s.lazy(() => backupStateSchema)),
    clusterId: s.optional(s.string()),
    createTimestamp: s.optional(s.dateTime()),
    copyTimestamp: s.optional(s.dateTime()),
    neverExpires: s.optional(s.boolean()),
    sourceRegion: s.optional(s.string()),
    sourceBackup: s.optional(s.string()),
    sourceCluster: s.optional(s.string()),
    deleteTimestamp: s.optional(s.dateTime()),
    tagList: s.optional(s.array(s.lazy(() => tagSchema))),
    hsmType: s.optional(s.string()),
    mode: s.optional(s.lazy(() => modeSchema)),
    _keysMap: {
      backupId: "BackupId",
      backupArn: "BackupArn",
      backupState: "BackupState",
      clusterId: "ClusterId",
      createTimestamp: "CreateTimestamp",
      copyTimestamp: "CopyTimestamp",
      neverExpires: "NeverExpires",
      sourceRegion: "SourceRegion",
      sourceBackup: "SourceBackup",
      sourceCluster: "SourceCluster",
      deleteTimestamp: "DeleteTimestamp",
      tagList: "TagList",
      hsmType: "HsmType",
      mode: "Mode",
    },
  },
  { additionalProperties: s.json() },
);
