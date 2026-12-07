import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { backupPolicySchema, type BackupPolicy } from "./backup-policy.js";
import { backupRetentionPolicySchema, type BackupRetentionPolicy } from "./backup-retention-policy.js";
import { certificatesSchema, type Certificates } from "./certificates.js";
import { hsmSchema, type Hsm } from "./hsm.js";
import {
  modeAmazonCloudHsmClusterApiSchema,
  type ModeAmazonCloudHsmClusterApi,
} from "./mode-amazon-cloud-hsm-cluster-api.js";
import { networkTypeSchema, type NetworkType } from "./network-type.js";
import { stateClusterSchema, type StateCluster } from "./state-cluster.js";
import { tagSchema, type Tag } from "./tag.js";

export type Cluster = {
  /** The cluster's backup policy. */
  backupPolicy?: BackupPolicy;
  backupRetentionPolicy?: BackupRetentionPolicy;
  /** The cluster's identifier (ID). */
  clusterId?: string;
  /** The date and time when the cluster was created. */
  createTimestamp?: Date;
  /** Contains information about the HSMs in the cluster. */
  hsms?: Hsm[];
  /** The type of HSM that the cluster contains. */
  hsmType?: string;
  /** The timestamp until when the cluster can be rolled back to its original HSM type. */
  hsmTypeRollbackExpiration?: Date;
  /** The default password for the cluster's Pre-Crypto Officer (PRECO) user. */
  preCoPassword?: string;
  /** The identifier (ID) of the cluster's security group. */
  securityGroup?: string;
  /**
   * The identifier (ID) of the backup used to create the cluster. This value exists only when the
   * cluster was created from a backup.
   */
  sourceBackupId?: string;
  /** The cluster's state. */
  state?: StateCluster;
  /** A description of the cluster's state. */
  stateMessage?: string;
  /** A map from availability zone to the cluster’s subnet in that availability zone. */
  subnetMapping?: Record<string, string>;
  /** The identifier (ID) of the virtual private cloud (VPC) that contains the cluster. */
  vpcId?: string;
  /**
   * The cluster's NetworkType can be IPv4 (the default) or DUALSTACK. The IPv4 NetworkType
   * restricts communication between your application and the hardware security modules (HSMs) to
   * the IPv4 protocol only. The DUALSTACK NetworkType enables communication over both IPv4 and IPv6
   * protocols. To use DUALSTACK, configure your virtual private cloud (VPC) and subnets to support
   * both IPv4 and IPv6. This configuration involves adding IPv6 Classless Inter-Domain Routing
   * (CIDR) blocks to the existing IPv4 CIDR blocks in your subnets. The NetworkType you choose
   * affects the network addressing options for your
   */
  networkType?: NetworkType;
  certificates?: Certificates;
  /** The list of tags for the cluster. */
  tagList?: Tag[];
  /** The mode of the cluster. */
  mode?: ModeAmazonCloudHsmClusterApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterSchema: Schema<Cluster> = s.object<Cluster>(
  {
    backupPolicy: s.optional(s.lazy(() => backupPolicySchema)),
    backupRetentionPolicy: s.optional(s.lazy(() => backupRetentionPolicySchema)),
    clusterId: s.optional(s.string()),
    createTimestamp: s.optional(s.dateTime()),
    hsms: s.optional(s.array(s.lazy(() => hsmSchema))),
    hsmType: s.optional(s.string()),
    hsmTypeRollbackExpiration: s.optional(s.dateTime()),
    preCoPassword: s.optional(s.string()),
    securityGroup: s.optional(s.string()),
    sourceBackupId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateClusterSchema)),
    stateMessage: s.optional(s.string()),
    subnetMapping: s.optional(s.record(s.string(), s.string())),
    vpcId: s.optional(s.string()),
    networkType: s.optional(s.lazy(() => networkTypeSchema)),
    certificates: s.optional(s.lazy(() => certificatesSchema)),
    tagList: s.optional(s.array(s.lazy(() => tagSchema))),
    mode: s.optional(s.lazy(() => modeAmazonCloudHsmClusterApiSchema)),
    _keysMap: {
      backupPolicy: "BackupPolicy",
      backupRetentionPolicy: "BackupRetentionPolicy",
      clusterId: "ClusterId",
      createTimestamp: "CreateTimestamp",
      hsms: "Hsms",
      hsmType: "HsmType",
      hsmTypeRollbackExpiration: "HsmTypeRollbackExpiration",
      preCoPassword: "PreCoPassword",
      securityGroup: "SecurityGroup",
      sourceBackupId: "SourceBackupId",
      state: "State",
      stateMessage: "StateMessage",
      subnetMapping: "SubnetMapping",
      vpcId: "VpcId",
      networkType: "NetworkType",
      certificates: "Certificates",
      tagList: "TagList",
      mode: "Mode",
    },
  },
  { additionalProperties: s.json() },
);
