import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The cluster's backup policy. */
export const BackupPolicy = {
  Default: "DEFAULT",
} as const;
export type BackupPolicy = (typeof BackupPolicy)[keyof typeof BackupPolicy] | (string & {});

export const backupPolicySchema: EnumSchema<BackupPolicy> = s.enumOf<BackupPolicy>(BackupPolicy);
