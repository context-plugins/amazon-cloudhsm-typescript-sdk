import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetInitializeCluster = {
  BaldrApiServiceInitializeCluster: "BaldrApiService.InitializeCluster",
} as const;
export type XAmzTargetInitializeCluster =
  | (typeof XAmzTargetInitializeCluster)[keyof typeof XAmzTargetInitializeCluster]
  | (string & {});

export const xAmzTargetInitializeClusterSchema: EnumSchema<XAmzTargetInitializeCluster> =
  s.enumOf<XAmzTargetInitializeCluster>(XAmzTargetInitializeCluster);
