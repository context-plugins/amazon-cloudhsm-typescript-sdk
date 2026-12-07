import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeHsmRequest = {
  /** The ARN of the HSM. Either the HsmArn or the SerialNumber parameter must be specified. */
  hsmArn?: string;
  /**
   * The serial number of the HSM. Either the HsmArn or the HsmSerialNumber parameter must be
   * specified.
   */
  hsmSerialNumber?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeHsmRequestSchema: Schema<DescribeHsmRequest> = s.object<DescribeHsmRequest>(
  {
    hsmArn: s.optional(s.string()),
    hsmSerialNumber: s.optional(s.string()),
    _keysMap: {
      hsmArn: "HsmArn",
      hsmSerialNumber: "HsmSerialNumber",
    },
  },
  { additionalProperties: s.json() },
);
