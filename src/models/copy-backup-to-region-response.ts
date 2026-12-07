import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationBackupSchema, type DestinationBackup } from "./destination-backup.js";

export type CopyBackupToRegionResponse = {
  destinationBackup?: DestinationBackup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const copyBackupToRegionResponseSchema: Schema<CopyBackupToRegionResponse> =
  s.object<CopyBackupToRegionResponse>(
    {
      destinationBackup: s.optional(s.lazy(() => destinationBackupSchema)),
      _keysMap: {
        destinationBackup: "DestinationBackup",
      },
    },
    { additionalProperties: s.json() },
  );
