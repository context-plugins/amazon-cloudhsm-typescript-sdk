import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudHsmClusterApi = {
  BaldrApiServiceCreateCluster: "BaldrApiService.CreateCluster",
} as const;
export type XAmzTargetAmazonCloudHsmClusterApi =
  | (typeof XAmzTargetAmazonCloudHsmClusterApi)[keyof typeof XAmzTargetAmazonCloudHsmClusterApi]
  | (string & {});

export const xAmzTargetAmazonCloudHsmClusterApiSchema: EnumSchema<XAmzTargetAmazonCloudHsmClusterApi> =
  s.enumOf<XAmzTargetAmazonCloudHsmClusterApi>(XAmzTargetAmazonCloudHsmClusterApi);
