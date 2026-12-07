import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteResourcePolicyResponse = {
  /** Amazon Resource Name (ARN) of the resource from which the policy was deleted. */
  resourceArn?: string;
  /** The policy previously attached to the resource. */
  policy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteResourcePolicyResponseSchema: Schema<DeleteResourcePolicyResponse> =
  s.object<DeleteResourcePolicyResponse>(
    {
      resourceArn: s.optional(s.string()),
      policy: s.optional(s.string()),
      _keysMap: {
        resourceArn: "ResourceArn",
        policy: "Policy",
      },
    },
    { additionalProperties: s.json() },
  );
