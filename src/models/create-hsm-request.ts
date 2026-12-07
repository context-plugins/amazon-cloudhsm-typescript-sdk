import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateHsmRequest = {
  /** The identifier of the subnet in your VPC in which to place the HSM. */
  subnetId: string;
  /** The SSH public key to install on the HSM. */
  sshKey: string;
  /**
   * The IP address to assign to the HSM's ENI. If an IP address is not specified, an IP address
   * will be randomly chosen from the CIDR range of the subnet.
   */
  eniIp?: string;
  /**
   * The ARN of an IAM role to enable the AWS CloudHSM service to allocate an ENI on your behalf.
   */
  iamRoleArn: string;
  /** The external ID from IamRoleArn, if present. */
  externalId?: string;
  /** @default "PRODUCTION" */
  subscriptionType?: "PRODUCTION";
  /**
   * A user-defined token to ensure idempotence. Subsequent calls to this operation with the same
   * token will be ignored.
   */
  clientToken?: string;
  /**
   * The IP address for the syslog monitoring server. The AWS CloudHSM service only supports one
   * syslog monitoring server.
   */
  syslogIp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createHsmRequestSchema: Schema<CreateHsmRequest> = s.object<CreateHsmRequest>(
  {
    subnetId: s.string(),
    sshKey: s.string(),
    eniIp: s.optional(s.string()),
    iamRoleArn: s.string(),
    externalId: s.optional(s.string()),
    subscriptionType: s.defaulted(s.literal("PRODUCTION"), "PRODUCTION"),
    clientToken: s.optional(s.string()),
    syslogIp: s.optional(s.string()),
    _keysMap: {
      subnetId: "SubnetId",
      sshKey: "SshKey",
      eniIp: "EniIp",
      iamRoleArn: "IamRoleArn",
      externalId: "ExternalId",
      subscriptionType: "SubscriptionType",
      clientToken: "ClientToken",
      syslogIp: "SyslogIp",
    },
  },
  { additionalProperties: s.json() },
);
