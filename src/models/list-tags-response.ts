import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ListTagsResponse = {
  /** A list of tags. */
  tagList: Tag[];
  /**
   * An opaque string that indicates that the response contains only a subset of tags. Use this
   * value in a subsequent ListTags request to get more tags.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsResponseSchema: Schema<ListTagsResponse> = s.object<ListTagsResponse>(
  {
    tagList: s.array(s.lazy(() => tagSchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      tagList: "TagList",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
