import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeHsm = {
  CloudHsmFrontendServiceDescribeHsm: "CloudHsmFrontendService.DescribeHsm",
} as const;
export type XAmzTargetDescribeHsm =
  | (typeof XAmzTargetDescribeHsm)[keyof typeof XAmzTargetDescribeHsm]
  | (string & {});

export const xAmzTargetDescribeHsmSchema: EnumSchema<XAmzTargetDescribeHsm> =
  s.enumOf<XAmzTargetDescribeHsm>(XAmzTargetDescribeHsm);
