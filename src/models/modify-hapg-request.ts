import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyHapgRequest = {
  /** The ARN of the high-availability partition group to modify. */
  hapgArn: string;
  /** The new label for the high-availability partition group. */
  label?: string;
  /**
   * The list of partition serial numbers to make members of the high-availability partition group.
   */
  partitionSerialList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyHapgRequestSchema: Schema<ModifyHapgRequest> = s.object<ModifyHapgRequest>(
  {
    hapgArn: s.string(),
    label: s.optional(s.string()),
    partitionSerialList: s.optional(s.array(s.string())),
    _keysMap: {
      hapgArn: "HapgArn",
      label: "Label",
      partitionSerialList: "PartitionSerialList",
    },
  },
  { additionalProperties: s.json() },
);
