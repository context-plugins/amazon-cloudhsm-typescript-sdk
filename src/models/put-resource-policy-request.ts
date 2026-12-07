import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutResourcePolicyRequest = {
  /** Amazon Resource Name (ARN) of the resource to which you want to attach a policy. */
  resourceArn?: string;
  /**
   * The policy you want to associate with a resource. For an example policy, see Working with
   * shared backups in the CloudHSM User Guide
   */
  policy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putResourcePolicyRequestSchema: Schema<PutResourcePolicyRequest> =
  s.object<PutResourcePolicyRequest>(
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
