import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { backupSchema, type Backup } from "./backup.js";

export type ModifyBackupAttributesResponse = {
  backup?: Backup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyBackupAttributesResponseSchema: Schema<ModifyBackupAttributesResponse> =
  s.object<ModifyBackupAttributesResponse>(
    {
      backup: s.optional(s.lazy(() => backupSchema)),
      _keysMap: {
        backup: "Backup",
      },
    },
    { additionalProperties: s.json() },
  );
