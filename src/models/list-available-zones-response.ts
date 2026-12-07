import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListAvailableZonesResponse = {
  /** The list of Availability Zones that have available AWS CloudHSM capacity. */
  azList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAvailableZonesResponseSchema: Schema<ListAvailableZonesResponse> =
  s.object<ListAvailableZonesResponse>(
    {
      azList: s.optional(s.array(s.string())),
      _keysMap: {
        azList: "AZList",
      },
    },
    { additionalProperties: s.json() },
  );
