import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clientVersionSchema, type ClientVersion } from "./client-version.js";

export type GetConfigRequest = {
  /** The ARN of the client. */
  clientArn: string;
  /** The client version. */
  clientVersion: ClientVersion;
  /**
   * A list of ARNs that identify the high-availability partition groups that are associated with
   * the client.
   */
  hapgList: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConfigRequestSchema: Schema<GetConfigRequest> = s.object<GetConfigRequest>(
  {
    clientArn: s.string(),
    clientVersion: clientVersionSchema,
    hapgList: s.array(s.string()),
    _keysMap: {
      clientArn: "ClientArn",
      clientVersion: "ClientVersion",
      hapgList: "HapgList",
    },
  },
  { additionalProperties: s.json() },
);
