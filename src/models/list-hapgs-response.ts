import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListHapgsResponse = {
  /** The list of high-availability partition groups. */
  hapgList: string[];
  /**
   * If not null, more results are available. Pass this value to ListHapgs to retrieve the next set
   * of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listHapgsResponseSchema: Schema<ListHapgsResponse> = s.object<ListHapgsResponse>(
  {
    hapgList: s.array(s.string()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      hapgList: "HapgList",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
