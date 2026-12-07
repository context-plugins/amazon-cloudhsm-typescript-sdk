import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type BackupRetentionPolicy = {
  /**
   * The type of backup retention policy. For the DAYS type, the value is the number of days to
   * retain backups.
   */
  type?: Type;
  /** Use a value between 7 - 379. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const backupRetentionPolicySchema: Schema<BackupRetentionPolicy> = s.object<BackupRetentionPolicy>(
  {
    type: s.optional(s.lazy(() => typeSchema)),
    value: s.optional(s.string()),
    _keysMap: {
      type: "Type",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
