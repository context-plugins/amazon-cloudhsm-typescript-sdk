import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteHapgRequest = {
  /** The ARN of the high-availability partition group to delete. */
  hapgArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteHapgRequestSchema: Schema<DeleteHapgRequest> = s.object<DeleteHapgRequest>(
  {
    hapgArn: s.string(),
    _keysMap: {
      hapgArn: "HapgArn",
    },
  },
  { additionalProperties: s.json() },
);
