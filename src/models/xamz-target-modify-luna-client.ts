import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetModifyLunaClient = {
  CloudHsmFrontendServiceModifyLunaClient: "CloudHsmFrontendService.ModifyLunaClient",
} as const;
export type XAmzTargetModifyLunaClient =
  | (typeof XAmzTargetModifyLunaClient)[keyof typeof XAmzTargetModifyLunaClient]
  | (string & {});

export const xAmzTargetModifyLunaClientSchema: EnumSchema<XAmzTargetModifyLunaClient> =
  s.enumOf<XAmzTargetModifyLunaClient>(XAmzTargetModifyLunaClient);
