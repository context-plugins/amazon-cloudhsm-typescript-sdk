import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The mode of the cluster. */
export const ModeAmazonCloudHsmClusterApi = {
  Fips: "FIPS",
  NonFips: "NON_FIPS",
} as const;
export type ModeAmazonCloudHsmClusterApi =
  | (typeof ModeAmazonCloudHsmClusterApi)[keyof typeof ModeAmazonCloudHsmClusterApi]
  | (string & {});

export const modeAmazonCloudHsmClusterApiSchema: EnumSchema<ModeAmazonCloudHsmClusterApi> =
  s.enumOf<ModeAmazonCloudHsmClusterApi>(ModeAmazonCloudHsmClusterApi);
