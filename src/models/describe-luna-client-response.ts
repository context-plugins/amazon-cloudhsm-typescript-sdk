import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeLunaClientResponse = {
  /** The ARN of the client. */
  clientArn?: string;
  /** The certificate installed on the HSMs used by this client. */
  certificate?: string;
  /** The certificate fingerprint. */
  certificateFingerprint?: string;
  /** The date and time the client was last modified. */
  lastModifiedTimestamp?: string;
  /** The label of the client. */
  label?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLunaClientResponseSchema: Schema<DescribeLunaClientResponse> =
  s.object<DescribeLunaClientResponse>(
    {
      clientArn: s.optional(s.string()),
      certificate: s.optional(s.string()),
      certificateFingerprint: s.optional(s.string()),
      lastModifiedTimestamp: s.optional(s.string()),
      label: s.optional(s.string()),
      _keysMap: {
        clientArn: "ClientArn",
        certificate: "Certificate",
        certificateFingerprint: "CertificateFingerprint",
        lastModifiedTimestamp: "LastModifiedTimestamp",
        label: "Label",
      },
    },
    { additionalProperties: s.json() },
  );
