import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The mode to use in the cluster. The allowed values are FIPS and NON_FIPS. */
export const ModeCreateClusterRequest = {
  Fips: "FIPS",
  NonFips: "NON_FIPS",
} as const;
export type ModeCreateClusterRequest =
  | (typeof ModeCreateClusterRequest)[keyof typeof ModeCreateClusterRequest]
  | (string & {});

export const modeCreateClusterRequestSchema: EnumSchema<ModeCreateClusterRequest> =
  s.enumOf<ModeCreateClusterRequest>(ModeCreateClusterRequest);
