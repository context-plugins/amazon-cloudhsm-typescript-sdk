import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeHapgRequest = {
  /** The ARN of the high-availability partition group to describe. */
  hapgArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeHapgRequestSchema: Schema<DescribeHapgRequest> = s.object<DescribeHapgRequest>(
  {
    hapgArn: s.string(),
    _keysMap: {
      hapgArn: "HapgArn",
    },
  },
  { additionalProperties: s.json() },
);
