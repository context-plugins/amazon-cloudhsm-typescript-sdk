import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The NetworkType to create a cluster with. The allowed values are IPV4 and DUALSTACK. */
export const NetworkTypeCreateClusterRequest = {
  Ipv4: "IPV4",
  Dualstack: "DUALSTACK",
} as const;
export type NetworkTypeCreateClusterRequest =
  | (typeof NetworkTypeCreateClusterRequest)[keyof typeof NetworkTypeCreateClusterRequest]
  | (string & {});

export const networkTypeCreateClusterRequestSchema: EnumSchema<NetworkTypeCreateClusterRequest> =
  s.enumOf<NetworkTypeCreateClusterRequest>(NetworkTypeCreateClusterRequest);
