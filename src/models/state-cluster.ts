import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The cluster's state. */
export const StateCluster = {
  CreateInProgress: "CREATE_IN_PROGRESS",
  Uninitialized: "UNINITIALIZED",
  InitializeInProgress: "INITIALIZE_IN_PROGRESS",
  Initialized: "INITIALIZED",
  Active: "ACTIVE",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  ModifyInProgress: "MODIFY_IN_PROGRESS",
  RollbackInProgress: "ROLLBACK_IN_PROGRESS",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  Deleted: "DELETED",
  Degraded: "DEGRADED",
} as const;
export type StateCluster = (typeof StateCluster)[keyof typeof StateCluster] | (string & {});

export const stateClusterSchema: EnumSchema<StateCluster> = s.enumOf<StateCluster>(StateCluster);
