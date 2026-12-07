import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UntagResourceRequest = {
  /**
   * The cluster identifier (ID) for the cluster whose tags you are removing. To find the cluster
   * ID, use DescribeClusters.
   */
  resourceId: string;
  /**
   * A list of one or more tag keys for the tags that you are removing. Specify only the tag keys,
   * not the tag values.
   */
  tagKeyList: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const untagResourceRequestSchema: Schema<UntagResourceRequest> = s.object<UntagResourceRequest>(
  {
    resourceId: s.string(),
    tagKeyList: s.array(s.string()),
    _keysMap: {
      resourceId: "ResourceId",
      tagKeyList: "TagKeyList",
    },
  },
  { additionalProperties: s.json() },
);
