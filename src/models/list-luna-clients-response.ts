import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListLunaClientsResponse = {
  /** The list of clients. */
  clientList: string[];
  /**
   * If not null, more results are available. Pass this to ListLunaClients to retrieve the next set
   * of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLunaClientsResponseSchema: Schema<ListLunaClientsResponse> =
  s.object<ListLunaClientsResponse>(
    {
      clientList: s.array(s.string()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        clientList: "ClientList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
