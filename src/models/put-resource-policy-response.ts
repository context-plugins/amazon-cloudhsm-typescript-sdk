import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutResourcePolicyResponse = {
  /** Amazon Resource Name (ARN) of the resource to which a policy is attached. */
  resourceArn?: string;
  /** The policy attached to a resource. */
  policy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putResourcePolicyResponseSchema: Schema<PutResourcePolicyResponse> =
  s.object<PutResourcePolicyResponse>(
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
