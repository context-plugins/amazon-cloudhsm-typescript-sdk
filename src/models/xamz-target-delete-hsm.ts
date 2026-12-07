import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteHsm = {
  CloudHsmFrontendServiceDeleteHsm: "CloudHsmFrontendService.DeleteHsm",
} as const;
export type XAmzTargetDeleteHsm =
  | (typeof XAmzTargetDeleteHsm)[keyof typeof XAmzTargetDeleteHsm]
  | (string & {});

export const xAmzTargetDeleteHsmSchema: EnumSchema<XAmzTargetDeleteHsm> =
  s.enumOf<XAmzTargetDeleteHsm>(XAmzTargetDeleteHsm);
