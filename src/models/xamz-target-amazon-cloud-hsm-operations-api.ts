import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudHsmOperationsApi = {
  BaldrApiServiceCopyBackupToRegion: "BaldrApiService.CopyBackupToRegion",
} as const;
export type XAmzTargetAmazonCloudHsmOperationsApi =
  | (typeof XAmzTargetAmazonCloudHsmOperationsApi)[keyof typeof XAmzTargetAmazonCloudHsmOperationsApi]
  | (string & {});

export const xAmzTargetAmazonCloudHsmOperationsApiSchema: EnumSchema<XAmzTargetAmazonCloudHsmOperationsApi> =
  s.enumOf<XAmzTargetAmazonCloudHsmOperationsApi>(XAmzTargetAmazonCloudHsmOperationsApi);
