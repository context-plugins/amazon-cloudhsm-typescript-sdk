import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListLunaClients = {
  CloudHsmFrontendServiceListLunaClients: "CloudHsmFrontendService.ListLunaClients",
} as const;
export type XAmzTargetListLunaClients =
  | (typeof XAmzTargetListLunaClients)[keyof typeof XAmzTargetListLunaClients]
  | (string & {});

export const xAmzTargetListLunaClientsSchema: EnumSchema<XAmzTargetListLunaClients> =
  s.enumOf<XAmzTargetListLunaClients>(XAmzTargetListLunaClients);
