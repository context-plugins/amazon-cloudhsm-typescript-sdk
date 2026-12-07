import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CopyBackupToRegionRequest = {
  /** The AWS region that will contain your copied CloudHSM cluster backup. */
  destinationRegion: string;
  /** The ID of the backup that will be copied to the destination region. */
  backupId: string;
  /**
   * Tags to apply to the destination backup during creation. If you specify tags, only these tags
   * will be applied to the destination backup. If you do not specify tags, the service copies tags
   * from the source backup to the destination backup.
   */
  tagList?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const copyBackupToRegionRequestSchema: Schema<CopyBackupToRegionRequest> =
  s.object<CopyBackupToRegionRequest>(
    {
      destinationRegion: s.string(),
      backupId: s.string(),
      tagList: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        destinationRegion: "DestinationRegion",
        backupId: "BackupId",
        tagList: "TagList",
      },
    },
    { additionalProperties: s.json() },
  );
