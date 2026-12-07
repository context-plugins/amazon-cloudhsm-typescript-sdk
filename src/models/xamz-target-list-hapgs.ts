import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListHapgs = {
  CloudHsmFrontendServiceListHapgs: "CloudHsmFrontendService.ListHapgs",
} as const;
export type XAmzTargetListHapgs =
  | (typeof XAmzTargetListHapgs)[keyof typeof XAmzTargetListHapgs]
  | (string & {});

export const xAmzTargetListHapgsSchema: EnumSchema<XAmzTargetListHapgs> =
  s.enumOf<XAmzTargetListHapgs>(XAmzTargetListHapgs);
