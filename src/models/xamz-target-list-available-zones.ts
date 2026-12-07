import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAvailableZones = {
  CloudHsmFrontendServiceListAvailableZones: "CloudHsmFrontendService.ListAvailableZones",
} as const;
export type XAmzTargetListAvailableZones =
  | (typeof XAmzTargetListAvailableZones)[keyof typeof XAmzTargetListAvailableZones]
  | (string & {});

export const xAmzTargetListAvailableZonesSchema: EnumSchema<XAmzTargetListAvailableZones> =
  s.enumOf<XAmzTargetListAvailableZones>(XAmzTargetListAvailableZones);
