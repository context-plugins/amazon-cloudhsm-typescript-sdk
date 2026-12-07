import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeLunaClientRequest = {
  /** The ARN of the client. */
  clientArn?: string;
  /** The certificate fingerprint. */
  certificateFingerprint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLunaClientRequestSchema: Schema<DescribeLunaClientRequest> =
  s.object<DescribeLunaClientRequest>(
    {
      clientArn: s.optional(s.string()),
      certificateFingerprint: s.optional(s.string()),
      _keysMap: {
        clientArn: "ClientArn",
        certificateFingerprint: "CertificateFingerprint",
      },
    },
    { additionalProperties: s.json() },
  );
