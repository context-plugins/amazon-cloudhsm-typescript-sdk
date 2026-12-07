import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DestinationBackup = {
  /** The date and time when both the source backup was created. */
  createTimestamp?: Date;
  /** The AWS region that contains the source backup from which the new backup was copied. */
  sourceRegion?: string;
  /** The identifier (ID) of the source backup from which the new backup was copied. */
  sourceBackup?: string;
  /**
   * The identifier (ID) of the cluster containing the source backup from which the new backup was
   * copied.
   */
  sourceCluster?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationBackupSchema: Schema<DestinationBackup> = s.object<DestinationBackup>(
  {
    createTimestamp: s.optional(s.dateTime()),
    sourceRegion: s.optional(s.string()),
    sourceBackup: s.optional(s.string()),
    sourceCluster: s.optional(s.string()),
    _keysMap: {
      createTimestamp: "CreateTimestamp",
      sourceRegion: "SourceRegion",
      sourceBackup: "SourceBackup",
      sourceCluster: "SourceCluster",
    },
  },
  { additionalProperties: s.json() },
);
