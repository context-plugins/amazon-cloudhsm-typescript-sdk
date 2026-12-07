import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";

export type Hsm = {
  /** The Availability Zone that contains the HSM. */
  availabilityZone?: string;
  /** The identifier (ID) of the cluster that contains the HSM. */
  clusterId?: string;
  /** The subnet that contains the HSM's elastic network interface (ENI). */
  subnetId?: string;
  /** The identifier (ID) of the HSM's elastic network interface (ENI). */
  eniId?: string;
  /** The IP address of the HSM's elastic network interface (ENI). */
  eniIp?: string;
  /** The IPv6 address (if any) of the HSM's elastic network interface (ENI). */
  eniIpV6?: string;
  /** The HSM's identifier (ID). */
  hsmId: string;
  /** The type of HSM. */
  hsmType?: string;
  /** The HSM's state. */
  state?: State;
  /** A description of the HSM's state. */
  stateMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hsmSchema: Schema<Hsm> = s.object<Hsm>(
  {
    availabilityZone: s.optional(s.string()),
    clusterId: s.optional(s.string()),
    subnetId: s.optional(s.string()),
    eniId: s.optional(s.string()),
    eniIp: s.optional(s.string()),
    eniIpV6: s.optional(s.string()),
    hsmId: s.string(),
    hsmType: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateSchema)),
    stateMessage: s.optional(s.string()),
    _keysMap: {
      availabilityZone: "AvailabilityZone",
      clusterId: "ClusterId",
      subnetId: "SubnetId",
      eniId: "EniId",
      eniIp: "EniIp",
      eniIpV6: "EniIpV6",
      hsmId: "HsmId",
      hsmType: "HsmType",
      state: "State",
      stateMessage: "StateMessage",
    },
  },
  { additionalProperties: s.json() },
);
