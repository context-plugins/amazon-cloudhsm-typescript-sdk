import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteHsmRequest = {
  /** The ARN of the HSM to delete. */
  hsmArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteHsmRequestSchema: Schema<DeleteHsmRequest> = s.object<DeleteHsmRequest>(
  {
    hsmArn: s.string(),
    _keysMap: {
      hsmArn: "HsmArn",
    },
  },
  { additionalProperties: s.json() },
);
