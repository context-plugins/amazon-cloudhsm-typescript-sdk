import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type TagResourceRequest = {
  /**
   * The cluster identifier (ID) for the cluster that you are tagging. To find the cluster ID, use
   * DescribeClusters.
   */
  resourceId: string;
  /** A list of one or more tags. */
  tagList: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagResourceRequestSchema: Schema<TagResourceRequest> = s.object<TagResourceRequest>(
  {
    resourceId: s.string(),
    tagList: s.array(s.lazy(() => tagSchema)),
    _keysMap: {
      resourceId: "ResourceId",
      tagList: "TagList",
    },
  },
  { additionalProperties: s.json() },
);
