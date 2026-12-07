import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudHsmHsmApi = {
  CloudHsmFrontendServiceCreateHsm: "CloudHsmFrontendService.CreateHsm",
} as const;
export type XAmzTargetAmazonCloudHsmHsmApi =
  | (typeof XAmzTargetAmazonCloudHsmHsmApi)[keyof typeof XAmzTargetAmazonCloudHsmHsmApi]
  | (string & {});

export const xAmzTargetAmazonCloudHsmHsmApiSchema: EnumSchema<XAmzTargetAmazonCloudHsmHsmApi> =
  s.enumOf<XAmzTargetAmazonCloudHsmHsmApi>(XAmzTargetAmazonCloudHsmHsmApi);
