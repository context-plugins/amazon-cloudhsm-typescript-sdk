import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTagsRequest = {
  /**
   * The cluster identifier (ID) for the cluster whose tags you are getting. To find the cluster ID,
   * use DescribeClusters.
   */
  resourceId: string;
  /**
   * The NextToken value that you received in the previous response. Use this value to get more
   * tags.
   */
  nextToken?: string;
  /**
   * The maximum number of tags to return in the response. When there are more tags than the number
   * you specify, the response contains a NextToken value.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsRequestSchema: Schema<ListTagsRequest> = s.object<ListTagsRequest>(
  {
    resourceId: s.string(),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    _keysMap: {
      resourceId: "ResourceId",
      nextToken: "NextToken",
      maxResults: "MaxResults",
    },
  },
  { additionalProperties: s.json() },
);
