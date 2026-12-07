import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";
import { subscriptionTypeSchema, type SubscriptionType } from "./subscription-type.js";

export type DescribeHsmResponse = {
  /** The ARN of the HSM. */
  hsmArn?: string;
  /** The status of the HSM. */
  status?: Status;
  /** Contains additional information about the status of the HSM. */
  statusDetails?: string;
  /** The Availability Zone that the HSM is in. */
  availabilityZone?: string;
  /** The identifier of the elastic network interface (ENI) attached to the HSM. */
  eniId?: string;
  /** The IP address assigned to the HSM's ENI. */
  eniIp?: string;
  subscriptionType?: SubscriptionType;
  /** The subscription start date. */
  subscriptionStartDate?: string;
  /** The subscription end date. */
  subscriptionEndDate?: string;
  /** The identifier of the VPC that the HSM is in. */
  vpcId?: string;
  /** The identifier of the subnet that the HSM is in. */
  subnetId?: string;
  /** The ARN of the IAM role assigned to the HSM. */
  iamRoleArn?: string;
  /** The serial number of the HSM. */
  serialNumber?: string;
  /** The name of the HSM vendor. */
  vendorName?: string;
  /** The HSM model type. */
  hsmType?: string;
  /** The HSM software version. */
  softwareVersion?: string;
  /** The public SSH key. */
  sshPublicKey?: string;
  /** The date and time that the SSH key was last updated. */
  sshKeyLastUpdated?: string;
  /** The URI of the certificate server. */
  serverCertUri?: string;
  /** The date and time that the server certificate was last updated. */
  serverCertLastUpdated?: string;
  /** The list of partitions on the HSM. */
  partitions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeHsmResponseSchema: Schema<DescribeHsmResponse> = s.object<DescribeHsmResponse>(
  {
    hsmArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusSchema)),
    statusDetails: s.optional(s.string()),
    availabilityZone: s.optional(s.string()),
    eniId: s.optional(s.string()),
    eniIp: s.optional(s.string()),
    subscriptionType: s.optional(s.lazy(() => subscriptionTypeSchema)),
    subscriptionStartDate: s.optional(s.string()),
    subscriptionEndDate: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    subnetId: s.optional(s.string()),
    iamRoleArn: s.optional(s.string()),
    serialNumber: s.optional(s.string()),
    vendorName: s.optional(s.string()),
    hsmType: s.optional(s.string()),
    softwareVersion: s.optional(s.string()),
    sshPublicKey: s.optional(s.string()),
    sshKeyLastUpdated: s.optional(s.string()),
    serverCertUri: s.optional(s.string()),
    serverCertLastUpdated: s.optional(s.string()),
    partitions: s.optional(s.array(s.string())),
    _keysMap: {
      hsmArn: "HsmArn",
      status: "Status",
      statusDetails: "StatusDetails",
      availabilityZone: "AvailabilityZone",
      eniId: "EniId",
      eniIp: "EniIp",
      subscriptionType: "SubscriptionType",
      subscriptionStartDate: "SubscriptionStartDate",
      subscriptionEndDate: "SubscriptionEndDate",
      vpcId: "VpcId",
      subnetId: "SubnetId",
      iamRoleArn: "IamRoleArn",
      serialNumber: "SerialNumber",
      vendorName: "VendorName",
      hsmType: "HsmType",
      softwareVersion: "SoftwareVersion",
      sshPublicKey: "SshPublicKey",
      sshKeyLastUpdated: "SshKeyLastUpdated",
      serverCertUri: "ServerCertUri",
      serverCertLastUpdated: "ServerCertLastUpdated",
      partitions: "Partitions",
    },
  },
  { additionalProperties: s.json() },
);
