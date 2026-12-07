import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeHapg = {
  CloudHsmFrontendServiceDescribeHapg: "CloudHsmFrontendService.DescribeHapg",
} as const;
export type XAmzTargetDescribeHapg =
  | (typeof XAmzTargetDescribeHapg)[keyof typeof XAmzTargetDescribeHapg]
  | (string & {});

export const xAmzTargetDescribeHapgSchema: EnumSchema<XAmzTargetDescribeHapg> =
  s.enumOf<XAmzTargetDescribeHapg>(XAmzTargetDescribeHapg);
