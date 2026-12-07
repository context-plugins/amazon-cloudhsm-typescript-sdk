import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetModifyHapg = {
  CloudHsmFrontendServiceModifyHapg: "CloudHsmFrontendService.ModifyHapg",
} as const;
export type XAmzTargetModifyHapg =
  | (typeof XAmzTargetModifyHapg)[keyof typeof XAmzTargetModifyHapg]
  | (string & {});

export const xAmzTargetModifyHapgSchema: EnumSchema<XAmzTargetModifyHapg> =
  s.enumOf<XAmzTargetModifyHapg>(XAmzTargetModifyHapg);
