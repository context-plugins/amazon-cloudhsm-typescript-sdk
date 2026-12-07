import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateLunaClientRequest = {
  /** The label for the client. */
  label?: string;
  /**
   * The contents of a Base64-Encoded X.509 v3 certificate to be installed on the HSMs used by this
   * client.
   */
  certificate: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLunaClientRequestSchema: Schema<CreateLunaClientRequest> =
  s.object<CreateLunaClientRequest>(
    {
      label: s.optional(s.string()),
      certificate: s.string(),
      _keysMap: {
        label: "Label",
        certificate: "Certificate",
      },
    },
    { additionalProperties: s.json() },
  );
