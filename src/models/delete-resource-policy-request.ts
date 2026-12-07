import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteResourcePolicyRequest = {
  /** Amazon Resource Name (ARN) of the resource from which the policy will be removed. */
  resourceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteResourcePolicyRequestSchema: Schema<DeleteResourcePolicyRequest> =
  s.object<DeleteResourcePolicyRequest>(
    {
      resourceArn: s.optional(s.string()),
      _keysMap: {
        resourceArn: "ResourceArn",
      },
    },
    { additionalProperties: s.json() },
  );
