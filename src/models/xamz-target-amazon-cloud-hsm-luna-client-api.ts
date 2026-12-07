import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudHsmLunaClientApi = {
  CloudHsmFrontendServiceCreateLunaClient: "CloudHsmFrontendService.CreateLunaClient",
} as const;
export type XAmzTargetAmazonCloudHsmLunaClientApi =
  | (typeof XAmzTargetAmazonCloudHsmLunaClientApi)[keyof typeof XAmzTargetAmazonCloudHsmLunaClientApi]
  | (string & {});

export const xAmzTargetAmazonCloudHsmLunaClientApiSchema: EnumSchema<XAmzTargetAmazonCloudHsmLunaClientApi> =
  s.enumOf<XAmzTargetAmazonCloudHsmLunaClientApi>(XAmzTargetAmazonCloudHsmLunaClientApi);
