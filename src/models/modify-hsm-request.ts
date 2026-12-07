import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyHsmRequest = {
  /** The ARN of the HSM to modify. */
  hsmArn: string;
  /**
   * The new identifier of the subnet that the HSM is in. The new subnet must be in the same
   * Availability Zone as the current subnet.
   */
  subnetId?: string;
  /**
   * The new IP address for the elastic network interface (ENI) attached to the HSM. If the HSM is
   * moved to a different subnet, and an IP address is not specified, an IP address will be randomly
   * chosen from the CIDR range of the new subnet.
   */
  eniIp?: string;
  /** The new IAM role ARN. */
  iamRoleArn?: string;
  /** The new external ID. */
  externalId?: string;
  /**
   * The new IP address for the syslog monitoring server. The AWS CloudHSM service only supports one
   * syslog monitoring server.
   */
  syslogIp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyHsmRequestSchema: Schema<ModifyHsmRequest> = s.object<ModifyHsmRequest>(
  {
    hsmArn: s.string(),
    subnetId: s.optional(s.string()),
    eniIp: s.optional(s.string()),
    iamRoleArn: s.optional(s.string()),
    externalId: s.optional(s.string()),
    syslogIp: s.optional(s.string()),
    _keysMap: {
      hsmArn: "HsmArn",
      subnetId: "SubnetId",
      eniIp: "EniIp",
      iamRoleArn: "IamRoleArn",
      externalId: "ExternalId",
      syslogIp: "SyslogIp",
    },
  },
  { additionalProperties: s.json() },
);
