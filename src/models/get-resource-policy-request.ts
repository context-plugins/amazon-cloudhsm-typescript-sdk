import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetResourcePolicyRequest = {
  /** Amazon Resource Name (ARN) of the resource to which a policy is attached. */
  resourceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourcePolicyRequestSchema: Schema<GetResourcePolicyRequest> =
  s.object<GetResourcePolicyRequest>(
    {
      resourceArn: s.optional(s.string()),
      _keysMap: {
        resourceArn: "ResourceArn",
      },
    },
    { additionalProperties: s.json() },
  );
