import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetModifyBackupAttributes = {
  BaldrApiServiceModifyBackupAttributes: "BaldrApiService.ModifyBackupAttributes",
} as const;
export type XAmzTargetModifyBackupAttributes =
  | (typeof XAmzTargetModifyBackupAttributes)[keyof typeof XAmzTargetModifyBackupAttributes]
  | (string & {});

export const xAmzTargetModifyBackupAttributesSchema: EnumSchema<XAmzTargetModifyBackupAttributes> =
  s.enumOf<XAmzTargetModifyBackupAttributes>(XAmzTargetModifyBackupAttributes);
