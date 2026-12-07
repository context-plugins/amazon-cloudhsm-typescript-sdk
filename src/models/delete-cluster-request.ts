import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteClusterRequest = {
  /**
   * The identifier (ID) of the cluster that you are deleting. To find the cluster ID, use
   * DescribeClusters.
   */
  clusterId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteClusterRequestSchema: Schema<DeleteClusterRequest> = s.object<DeleteClusterRequest>(
  {
    clusterId: s.string(),
    _keysMap: {
      clusterId: "ClusterId",
    },
  },
  { additionalProperties: s.json() },
);
