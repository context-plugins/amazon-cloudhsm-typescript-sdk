import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeClustersRequest = {
  /**
   * One or more filters to limit the items returned in the response. Use the clusterIds filter to
   * return only the specified clusters. Specify clusters by their cluster identifier (ID). Use the
   * vpcIds filter to return only the clusters in the specified virtual private clouds (VPCs).
   * Specify VPCs by their VPC identifier (ID). Use the states filter to return only clusters that
   * match the specified state.
   */
  filters?: Record<string, unknown>;
  /**
   * The NextToken value that you received in the previous response. Use this value to get more
   * clusters.
   */
  nextToken?: string;
  /**
   * The maximum number of clusters to return in the response. When there are more clusters than the
   * number you specify, the response contains a NextToken value.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeClustersRequestSchema: Schema<DescribeClustersRequest> =
  s.object<DescribeClustersRequest>(
    {
      filters: s.optional(s.record(s.string(), s.unknown())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        filters: "Filters",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
