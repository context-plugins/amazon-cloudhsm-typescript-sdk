import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudHsmInternalExceptionError = {
  /** Additional information about the error. */
  message?: string;
  /** Indicates if the action can be retried. */
  retryable?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudHsmInternalExceptionErrorSchema: Schema<CloudHsmInternalExceptionError> =
  s.object<CloudHsmInternalExceptionError>(
    {
      message: s.optional(s.string()),
      retryable: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
