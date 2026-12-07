import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListHsms = {
  CloudHsmFrontendServiceListHsms: "CloudHsmFrontendService.ListHsms",
} as const;
export type XAmzTargetListHsms = (typeof XAmzTargetListHsms)[keyof typeof XAmzTargetListHsms] | (string & {});

export const xAmzTargetListHsmsSchema: EnumSchema<XAmzTargetListHsms> =
  s.enumOf<XAmzTargetListHsms>(XAmzTargetListHsms);
