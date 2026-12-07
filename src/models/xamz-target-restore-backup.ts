import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRestoreBackup = {
  BaldrApiServiceRestoreBackup: "BaldrApiService.RestoreBackup",
} as const;
export type XAmzTargetRestoreBackup =
  | (typeof XAmzTargetRestoreBackup)[keyof typeof XAmzTargetRestoreBackup]
  | (string & {});

export const xAmzTargetRestoreBackupSchema: EnumSchema<XAmzTargetRestoreBackup> =
  s.enumOf<XAmzTargetRestoreBackup>(XAmzTargetRestoreBackup);
