import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeClusters = {
  BaldrApiServiceDescribeClusters: "BaldrApiService.DescribeClusters",
} as const;
export type XAmzTargetDescribeClusters =
  | (typeof XAmzTargetDescribeClusters)[keyof typeof XAmzTargetDescribeClusters]
  | (string & {});

export const xAmzTargetDescribeClustersSchema: EnumSchema<XAmzTargetDescribeClusters> =
  s.enumOf<XAmzTargetDescribeClusters>(XAmzTargetDescribeClusters);
