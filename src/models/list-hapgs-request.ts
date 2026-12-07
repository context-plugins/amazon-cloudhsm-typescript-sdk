import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListHapgsRequest = {
  /** The NextToken value from a previous call to ListHapgs. Pass null if this is the first call. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listHapgsRequestSchema: Schema<ListHapgsRequest> = s.object<ListHapgsRequest>(
  {
    nextToken: s.optional(s.string()),
    _keysMap: {
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
