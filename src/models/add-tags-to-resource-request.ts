import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type AddTagsToResourceRequest = {
  /** The Amazon Resource Name (ARN) of the AWS CloudHSM resource to tag. */
  resourceArn: string;
  /** One or more tags. */
  tagList: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addTagsToResourceRequestSchema: Schema<AddTagsToResourceRequest> =
  s.object<AddTagsToResourceRequest>(
    {
      resourceArn: s.string(),
      tagList: s.array(s.lazy(() => tagSchema)),
      _keysMap: {
        resourceArn: "ResourceArn",
        tagList: "TagList",
      },
    },
    { additionalProperties: s.json() },
  );
