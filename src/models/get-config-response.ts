import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetConfigResponse = {
  /** The type of credentials. */
  configType?: string;
  /** The chrystoki.conf configuration file. */
  configFile?: string;
  /** The certificate file containing the server.pem files of the HSMs. */
  configCred?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConfigResponseSchema: Schema<GetConfigResponse> = s.object<GetConfigResponse>(
  {
    configType: s.optional(s.string()),
    configFile: s.optional(s.string()),
    configCred: s.optional(s.string()),
    _keysMap: {
      configType: "ConfigType",
      configFile: "ConfigFile",
      configCred: "ConfigCred",
    },
  },
  { additionalProperties: s.json() },
);
