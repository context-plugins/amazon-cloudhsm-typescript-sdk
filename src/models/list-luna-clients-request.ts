import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListLunaClientsRequest = {
  /**
   * The NextToken value from a previous call to ListLunaClients. Pass null if this is the first
   * call.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLunaClientsRequestSchema: Schema<ListLunaClientsRequest> = s.object<ListLunaClientsRequest>(
  {
    nextToken: s.optional(s.string()),
    _keysMap: {
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
