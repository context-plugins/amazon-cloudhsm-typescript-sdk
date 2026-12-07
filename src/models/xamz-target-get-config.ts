import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetConfig = {
  CloudHsmFrontendServiceGetConfig: "CloudHsmFrontendService.GetConfig",
} as const;
export type XAmzTargetGetConfig =
  | (typeof XAmzTargetGetConfig)[keyof typeof XAmzTargetGetConfig]
  | (string & {});

export const xAmzTargetGetConfigSchema: EnumSchema<XAmzTargetGetConfig> =
  s.enumOf<XAmzTargetGetConfig>(XAmzTargetGetConfig);
