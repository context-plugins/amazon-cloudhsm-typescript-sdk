import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudHsmTagApi = {
  CloudHsmFrontendServiceAddTagsToResource: "CloudHsmFrontendService.AddTagsToResource",
} as const;
export type XAmzTargetAmazonCloudHsmTagApi =
  | (typeof XAmzTargetAmazonCloudHsmTagApi)[keyof typeof XAmzTargetAmazonCloudHsmTagApi]
  | (string & {});

export const xAmzTargetAmazonCloudHsmTagApiSchema: EnumSchema<XAmzTargetAmazonCloudHsmTagApi> =
  s.enumOf<XAmzTargetAmazonCloudHsmTagApi>(XAmzTargetAmazonCloudHsmTagApi);
