import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeLunaClient = {
  CloudHsmFrontendServiceDescribeLunaClient: "CloudHsmFrontendService.DescribeLunaClient",
} as const;
export type XAmzTargetDescribeLunaClient =
  | (typeof XAmzTargetDescribeLunaClient)[keyof typeof XAmzTargetDescribeLunaClient]
  | (string & {});

export const xAmzTargetDescribeLunaClientSchema: EnumSchema<XAmzTargetDescribeLunaClient> =
  s.enumOf<XAmzTargetDescribeLunaClient>(XAmzTargetDescribeLunaClient);
