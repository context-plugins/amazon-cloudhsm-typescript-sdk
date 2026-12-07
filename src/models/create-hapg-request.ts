import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateHapgRequest = {
  /** The label of the new high-availability partition group. */
  label: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createHapgRequestSchema: Schema<CreateHapgRequest> = s.object<CreateHapgRequest>(
  {
    label: s.string(),
    _keysMap: {
      label: "Label",
    },
  },
  { additionalProperties: s.json() },
);
