import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { backupRetentionPolicySchema, type BackupRetentionPolicy } from "./backup-retention-policy.js";

export type ModifyClusterRequest = {
  /** The desired HSM type of the cluster. */
  hsmType?: string;
  backupRetentionPolicy?: BackupRetentionPolicy;
  /**
   * The identifier (ID) of the cluster that you want to modify. To find the cluster ID, use
   * DescribeClusters.
   */
  clusterId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyClusterRequestSchema: Schema<ModifyClusterRequest> = s.object<ModifyClusterRequest>(
  {
    hsmType: s.optional(s.string()),
    backupRetentionPolicy: s.optional(s.lazy(() => backupRetentionPolicySchema)),
    clusterId: s.string(),
    _keysMap: {
      hsmType: "HsmType",
      backupRetentionPolicy: "BackupRetentionPolicy",
      clusterId: "ClusterId",
    },
  },
  { additionalProperties: s.json() },
);
