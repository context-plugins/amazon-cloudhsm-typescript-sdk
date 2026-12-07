import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonCloudHsmHapgApiSchema,
  type StateAmazonCloudHsmHapgApi,
} from "./state-amazon-cloud-hsm-hapg-api.js";

export type DescribeHapgResponse = {
  /** The ARN of the high-availability partition group. */
  hapgArn?: string;
  /** The serial number of the high-availability partition group. */
  hapgSerial?: string;
  hsmsLastActionFailed?: string[];
  hsmsPendingDeletion?: string[];
  hsmsPendingRegistration?: string[];
  /** The label for the high-availability partition group. */
  label?: string;
  /** The date and time the high-availability partition group was last modified. */
  lastModifiedTimestamp?: string;
  /** The list of partition serial numbers that belong to the high-availability partition group. */
  partitionSerialList?: string[];
  /** The state of the high-availability partition group. */
  state?: StateAmazonCloudHsmHapgApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeHapgResponseSchema: Schema<DescribeHapgResponse> = s.object<DescribeHapgResponse>(
  {
    hapgArn: s.optional(s.string()),
    hapgSerial: s.optional(s.string()),
    hsmsLastActionFailed: s.optional(s.array(s.string())),
    hsmsPendingDeletion: s.optional(s.array(s.string())),
    hsmsPendingRegistration: s.optional(s.array(s.string())),
    label: s.optional(s.string()),
    lastModifiedTimestamp: s.optional(s.string()),
    partitionSerialList: s.optional(s.array(s.string())),
    state: s.optional(s.lazy(() => stateAmazonCloudHsmHapgApiSchema)),
    _keysMap: {
      hapgArn: "HapgArn",
      hapgSerial: "HapgSerial",
      hsmsLastActionFailed: "HsmsLastActionFailed",
      hsmsPendingDeletion: "HsmsPendingDeletion",
      hsmsPendingRegistration: "HsmsPendingRegistration",
      label: "Label",
      lastModifiedTimestamp: "LastModifiedTimestamp",
      partitionSerialList: "PartitionSerialList",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
