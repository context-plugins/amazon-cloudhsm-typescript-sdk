import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateHsmResponse = {
  /** The ARN of the HSM. */
  hsmArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createHsmResponseSchema: Schema<CreateHsmResponse> = s.object<CreateHsmResponse>(
  {
    hsmArn: s.optional(s.string()),
    _keysMap: {
      hsmArn: "HsmArn",
    },
  },
  { additionalProperties: s.json() },
);
