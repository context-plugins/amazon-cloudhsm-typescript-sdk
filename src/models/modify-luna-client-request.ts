import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyLunaClientRequest = {
  /** The ARN of the client. */
  clientArn: string;
  /** The new certificate for the client. */
  certificate: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyLunaClientRequestSchema: Schema<ModifyLunaClientRequest> =
  s.object<ModifyLunaClientRequest>(
    {
      clientArn: s.string(),
      certificate: s.string(),
      _keysMap: {
        clientArn: "ClientArn",
        certificate: "Certificate",
      },
    },
    { additionalProperties: s.json() },
  );
