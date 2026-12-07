import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { backupRetentionPolicySchema, type BackupRetentionPolicy } from "./backup-retention-policy.js";
import {
  modeCreateClusterRequestSchema,
  type ModeCreateClusterRequest,
} from "./mode-create-cluster-request.js";
import {
  networkTypeCreateClusterRequestSchema,
  type NetworkTypeCreateClusterRequest,
} from "./network-type-create-cluster-request.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateClusterRequest = {
  backupRetentionPolicy?: BackupRetentionPolicy;
  /** The type of HSM to use in the cluster. The allowed values are hsm1.medium and hsm2m.medium. */
  hsmType: string;
  /**
   * The identifier (ID) or the Amazon Resource Name (ARN) of the cluster backup to restore. Use
   * this value to restore the cluster from a backup instead of creating a new cluster. To find the
   * backup ID or ARN, use DescribeBackups. If using a backup in another account, the full ARN must
   * be supplied.
   */
  sourceBackupId?: string;
  /**
   * The identifiers (IDs) of the subnets where you are creating the cluster. You must specify at
   * least one subnet. If you specify multiple subnets, they must meet the following criteria: All
   * subnets must be in the same virtual private cloud (VPC). You can specify only one subnet per
   * Availability Zone.
   */
  subnetIds: string[];
  /** The NetworkType to create a cluster with. The allowed values are IPV4 and DUALSTACK. */
  networkType?: NetworkTypeCreateClusterRequest;
  /** Tags to apply to the CloudHSM cluster during creation. */
  tagList?: Tag[];
  /** The mode to use in the cluster. The allowed values are FIPS and NON_FIPS. */
  mode?: ModeCreateClusterRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createClusterRequestSchema: Schema<CreateClusterRequest> = s.object<CreateClusterRequest>(
  {
    backupRetentionPolicy: s.optional(s.lazy(() => backupRetentionPolicySchema)),
    hsmType: s.string(),
    sourceBackupId: s.optional(s.string()),
    subnetIds: s.array(s.string()),
    networkType: s.optional(s.lazy(() => networkTypeCreateClusterRequestSchema)),
    tagList: s.optional(s.array(s.lazy(() => tagSchema))),
    mode: s.optional(s.lazy(() => modeCreateClusterRequestSchema)),
    _keysMap: {
      backupRetentionPolicy: "BackupRetentionPolicy",
      hsmType: "HsmType",
      sourceBackupId: "SourceBackupId",
      subnetIds: "SubnetIds",
      networkType: "NetworkType",
      tagList: "TagList",
      mode: "Mode",
    },
  },
  { additionalProperties: s.json() },
);
