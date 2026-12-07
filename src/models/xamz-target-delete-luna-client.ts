import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteLunaClient = {
  CloudHsmFrontendServiceDeleteLunaClient: "CloudHsmFrontendService.DeleteLunaClient",
} as const;
export type XAmzTargetDeleteLunaClient =
  | (typeof XAmzTargetDeleteLunaClient)[keyof typeof XAmzTargetDeleteLunaClient]
  | (string & {});

export const xAmzTargetDeleteLunaClientSchema: EnumSchema<XAmzTargetDeleteLunaClient> =
  s.enumOf<XAmzTargetDeleteLunaClient>(XAmzTargetDeleteLunaClient);
