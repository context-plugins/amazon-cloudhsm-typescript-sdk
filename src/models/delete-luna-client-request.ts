import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLunaClientRequest = {
  /** The ARN of the client to delete. */
  clientArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLunaClientRequestSchema: Schema<DeleteLunaClientRequest> =
  s.object<DeleteLunaClientRequest>(
    {
      clientArn: s.string(),
      _keysMap: {
        clientArn: "ClientArn",
      },
    },
    { additionalProperties: s.json() },
  );
