import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLunaClientResponse = {
  /** The status of the action. */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLunaClientResponseSchema: Schema<DeleteLunaClientResponse> =
  s.object<DeleteLunaClientResponse>(
    {
      status: s.string(),
      _keysMap: {
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
