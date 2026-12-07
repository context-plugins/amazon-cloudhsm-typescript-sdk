import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudHsmHapgApi = {
  CloudHsmFrontendServiceCreateHapg: "CloudHsmFrontendService.CreateHapg",
} as const;
export type XAmzTargetAmazonCloudHsmHapgApi =
  | (typeof XAmzTargetAmazonCloudHsmHapgApi)[keyof typeof XAmzTargetAmazonCloudHsmHapgApi]
  | (string & {});

export const xAmzTargetAmazonCloudHsmHapgApiSchema: EnumSchema<XAmzTargetAmazonCloudHsmHapgApi> =
  s.enumOf<XAmzTargetAmazonCloudHsmHapgApi>(XAmzTargetAmazonCloudHsmHapgApi);
