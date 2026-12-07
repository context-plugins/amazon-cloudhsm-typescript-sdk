import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateClusterSchema, type StateCluster } from "./state-cluster.js";

export type InitializeClusterResponse = {
  /** The cluster's state. */
  state?: StateCluster;
  /** A description of the cluster's state. */
  stateMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const initializeClusterResponseSchema: Schema<InitializeClusterResponse> =
  s.object<InitializeClusterResponse>(
    {
      state: s.optional(s.lazy(() => stateClusterSchema)),
      stateMessage: s.optional(s.string()),
      _keysMap: {
        state: "State",
        stateMessage: "StateMessage",
      },
    },
    { additionalProperties: s.json() },
  );
