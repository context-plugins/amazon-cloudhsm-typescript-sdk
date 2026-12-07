import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteHapg = {
  CloudHsmFrontendServiceDeleteHapg: "CloudHsmFrontendService.DeleteHapg",
} as const;
export type XAmzTargetDeleteHapg =
  | (typeof XAmzTargetDeleteHapg)[keyof typeof XAmzTargetDeleteHapg]
  | (string & {});

export const xAmzTargetDeleteHapgSchema: EnumSchema<XAmzTargetDeleteHapg> =
  s.enumOf<XAmzTargetDeleteHapg>(XAmzTargetDeleteHapg);
