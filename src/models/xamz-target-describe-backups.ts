import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeBackups = {
  BaldrApiServiceDescribeBackups: "BaldrApiService.DescribeBackups",
} as const;
export type XAmzTargetDescribeBackups =
  | (typeof XAmzTargetDescribeBackups)[keyof typeof XAmzTargetDescribeBackups]
  | (string & {});

export const xAmzTargetDescribeBackupsSchema: EnumSchema<XAmzTargetDescribeBackups> =
  s.enumOf<XAmzTargetDescribeBackups>(XAmzTargetDescribeBackups);
