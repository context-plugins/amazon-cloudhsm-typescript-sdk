import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyHapgResponse = {
  /** The ARN of the high-availability partition group. */
  hapgArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyHapgResponseSchema: Schema<ModifyHapgResponse> = s.object<ModifyHapgResponse>(
  {
    hapgArn: s.optional(s.string()),
    _keysMap: {
      hapgArn: "HapgArn",
    },
  },
  { additionalProperties: s.json() },
);
