import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveTagsFromResourceRequest = {
  /** The Amazon Resource Name (ARN) of the AWS CloudHSM resource. */
  resourceArn: string;
  /**
   * The tag key or keys to remove. Specify only the tag key to remove (not the value). To overwrite
   * the value for an existing tag, use AddTagsToResource.
   */
  tagKeyList: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeTagsFromResourceRequestSchema: Schema<RemoveTagsFromResourceRequest> =
  s.object<RemoveTagsFromResourceRequest>(
    {
      resourceArn: s.string(),
      tagKeyList: s.array(s.string()),
      _keysMap: {
        resourceArn: "ResourceArn",
        tagKeyList: "TagKeyList",
      },
    },
    { additionalProperties: s.json() },
  );
