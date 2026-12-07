import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetModifyHsm = {
  CloudHsmFrontendServiceModifyHsm: "CloudHsmFrontendService.ModifyHsm",
} as const;
export type XAmzTargetModifyHsm =
  | (typeof XAmzTargetModifyHsm)[keyof typeof XAmzTargetModifyHsm]
  | (string & {});

export const xAmzTargetModifyHsmSchema: EnumSchema<XAmzTargetModifyHsm> =
  s.enumOf<XAmzTargetModifyHsm>(XAmzTargetModifyHsm);
