import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListHsmsResponse = {
  /** The list of ARNs that identify the HSMs. */
  hsmList?: string[];
  /**
   * If not null, more results are available. Pass this value to ListHsms to retrieve the next set
   * of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listHsmsResponseSchema: Schema<ListHsmsResponse> = s.object<ListHsmsResponse>(
  {
    hsmList: s.optional(s.array(s.string())),
    nextToken: s.optional(s.string()),
    _keysMap: {
      hsmList: "HsmList",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
