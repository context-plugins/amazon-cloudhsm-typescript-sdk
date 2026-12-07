import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeBackupsRequest = {
  /**
   * The NextToken value that you received in the previous response. Use this value to get more
   * backups.
   */
  nextToken?: string;
  /**
   * The maximum number of backups to return in the response. When there are more backups than the
   * number you specify, the response contains a NextToken value.
   */
  maxResults?: number;
  /**
   * One or more filters to limit the items returned in the response. Use the backupIds filter to
   * return only the specified backups. Specify backups by their backup identifier (ID). Use the
   * sourceBackupIds filter to return only the backups created from a source backup. The
   * sourceBackupID of a source backup is returned by the CopyBackupToRegion operation. Use the
   * clusterIds filter to return only the backups for the specified clusters. Specify clusters by
   * their cluster identifier (ID). Use the states filter to return only backups that match the
   * specified state. Use the neverExpires filter to return b
   */
  filters?: Record<string, unknown>;
  /**
   * Describe backups that are shared with you. By default when using this option, the command
   * returns backups that have been shared using a standard Resource Access Manager resource share.
   * In order for a backup that was shared using the PutResourcePolicy command to be returned, the
   * share must be promoted to a standard resource share using the RAM
   * PromoteResourceShareCreatedFromPolicy API operation. For more information about sharing
   * backups, see Working with shared backups in the CloudHSM User Guide.
   */
  shared?: boolean;
  /**
   * Designates whether or not to sort the return backups by ascending chronological order of
   * generation.
   */
  sortAscending?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBackupsRequestSchema: Schema<DescribeBackupsRequest> = s.object<DescribeBackupsRequest>(
  {
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    filters: s.optional(s.record(s.string(), s.unknown())),
    shared: s.optional(s.boolean()),
    sortAscending: s.optional(s.boolean()),
    _keysMap: {
      nextToken: "NextToken",
      maxResults: "MaxResults",
      filters: "Filters",
      shared: "Shared",
      sortAscending: "SortAscending",
    },
  },
  { additionalProperties: s.json() },
);
