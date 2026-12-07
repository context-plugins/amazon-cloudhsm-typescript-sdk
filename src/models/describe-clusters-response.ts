import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterSchema, type Cluster } from "./cluster.js";

export type DescribeClustersResponse = {
  /** A list of clusters. */
  clusters?: Cluster[];
  /**
   * An opaque string that indicates that the response contains only a subset of clusters. Use this
   * value in a subsequent DescribeClusters request to get more clusters.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeClustersResponseSchema: Schema<DescribeClustersResponse> =
  s.object<DescribeClustersResponse>(
    {
      clusters: s.optional(s.array(s.lazy(() => clusterSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        clusters: "Clusters",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
