import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudHsmResourcePolicyApi = {
  BaldrApiServiceDeleteResourcePolicy: "BaldrApiService.DeleteResourcePolicy",
} as const;
export type XAmzTargetAmazonCloudHsmResourcePolicyApi =
  | (typeof XAmzTargetAmazonCloudHsmResourcePolicyApi)[keyof typeof XAmzTargetAmazonCloudHsmResourcePolicyApi]
  | (string & {});

export const xAmzTargetAmazonCloudHsmResourcePolicyApiSchema: EnumSchema<XAmzTargetAmazonCloudHsmResourcePolicyApi> =
  s.enumOf<XAmzTargetAmazonCloudHsmResourcePolicyApi>(XAmzTargetAmazonCloudHsmResourcePolicyApi);
