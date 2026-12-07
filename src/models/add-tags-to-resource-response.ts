import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddTagsToResourceResponse = {
  /** The status of the operation. */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addTagsToResourceResponseSchema: Schema<AddTagsToResourceResponse> =
  s.object<AddTagsToResourceResponse>(
    {
      status: s.string(),
      _keysMap: {
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
