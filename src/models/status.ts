import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the HSM. */
export const Status = {
  Pending: "PENDING",
  Running: "RUNNING",
  Updating: "UPDATING",
  Suspended: "SUSPENDED",
  Terminating: "TERMINATING",
  Terminated: "TERMINATED",
  Degraded: "DEGRADED",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
