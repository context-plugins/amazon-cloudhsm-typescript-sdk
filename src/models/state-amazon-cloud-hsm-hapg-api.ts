import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the high-availability partition group. */
export const StateAmazonCloudHsmHapgApi = {
  Ready: "READY",
  Updating: "UPDATING",
  Degraded: "DEGRADED",
} as const;
export type StateAmazonCloudHsmHapgApi =
  | (typeof StateAmazonCloudHsmHapgApi)[keyof typeof StateAmazonCloudHsmHapgApi]
  | (string & {});

export const stateAmazonCloudHsmHapgApiSchema: EnumSchema<StateAmazonCloudHsmHapgApi> =
  s.enumOf<StateAmazonCloudHsmHapgApi>(StateAmazonCloudHsmHapgApi);
