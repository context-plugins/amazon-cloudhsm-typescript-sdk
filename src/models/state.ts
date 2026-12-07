import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HSM's state. */
export const State = {
  CreateInProgress: "CREATE_IN_PROGRESS",
  Active: "ACTIVE",
  Degraded: "DEGRADED",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  Deleted: "DELETED",
} as const;
export type State = (typeof State)[keyof typeof State] | (string & {});

export const stateSchema: EnumSchema<State> = s.enumOf<State>(State);
