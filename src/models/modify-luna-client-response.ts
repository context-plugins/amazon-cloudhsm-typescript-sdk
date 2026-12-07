import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyLunaClientResponse = {
  /** The ARN of the client. */
  clientArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyLunaClientResponseSchema: Schema<ModifyLunaClientResponse> =
  s.object<ModifyLunaClientResponse>(
    {
      clientArn: s.optional(s.string()),
      _keysMap: {
        clientArn: "ClientArn",
      },
    },
    { additionalProperties: s.json() },
  );
