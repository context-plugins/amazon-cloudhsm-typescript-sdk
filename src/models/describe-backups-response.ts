import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { backupSchema, type Backup } from "./backup.js";

export type DescribeBackupsResponse = {
  /** A list of backups. */
  backups?: Backup[];
  /**
   * An opaque string that indicates that the response contains only a subset of backups. Use this
   * value in a subsequent DescribeBackups request to get more backups.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBackupsResponseSchema: Schema<DescribeBackupsResponse> =
  s.object<DescribeBackupsResponse>(
    {
      backups: s.optional(s.array(s.lazy(() => backupSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        backups: "Backups",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
