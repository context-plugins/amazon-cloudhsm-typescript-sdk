import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The client version. */
export const ClientVersion = {
  _51: "5.1",
  _53: "5.3",
} as const;
export type ClientVersion = (typeof ClientVersion)[keyof typeof ClientVersion] | (string & {});

export const clientVersionSchema: EnumSchema<ClientVersion> = s.enumOf<ClientVersion>(ClientVersion);
