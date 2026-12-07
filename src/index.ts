export { AmazonCloudhsmClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { BackupApi } from "./resources/backup-api.js";
export { ClusterApi } from "./resources/cluster-api.js";
export { Hapg } from "./resources/hapg.js";
export { HsmApi } from "./resources/hsm-api.js";
export { LunaClient } from "./resources/luna-client.js";
export { Operations } from "./resources/operations.js";
export { ResourcePolicy } from "./resources/resource-policy.js";
export { TagApi } from "./resources/tag-api.js";

export {
  addTagsToResourceRequestSchema,
  type AddTagsToResourceRequest,
} from "./models/add-tags-to-resource-request.js";
export {
  addTagsToResourceResponseSchema,
  type AddTagsToResourceResponse,
} from "./models/add-tags-to-resource-response.js";
export { backupSchema, type Backup } from "./models/backup.js";
export { BackupPolicy, backupPolicySchema } from "./models/backup-policy.js";
export { backupRetentionPolicySchema, type BackupRetentionPolicy } from "./models/backup-retention-policy.js";
export { BackupState, backupStateSchema } from "./models/backup-state.js";
export { certificatesSchema, type Certificates } from "./models/certificates.js";
export { ClientVersion, clientVersionSchema } from "./models/client-version.js";
export {
  cloudHsmAccessDeniedExceptionSchema,
  type CloudHsmAccessDeniedException,
} from "./models/cloud-hsm-access-denied-exception.js";
export {
  cloudHsmAccessDeniedExceptionErrorSchema,
  type CloudHsmAccessDeniedExceptionError,
} from "./models/cloud-hsm-access-denied-exception-error.js";
export {
  cloudHsmInternalExceptionSchema,
  type CloudHsmInternalException,
} from "./models/cloud-hsm-internal-exception.js";
export {
  cloudHsmInternalExceptionErrorSchema,
  type CloudHsmInternalExceptionError,
} from "./models/cloud-hsm-internal-exception-error.js";
export {
  cloudHsmInternalFailureExceptionSchema,
  type CloudHsmInternalFailureException,
} from "./models/cloud-hsm-internal-failure-exception.js";
export {
  cloudHsmInternalFailureExceptionErrorSchema,
  type CloudHsmInternalFailureExceptionError,
} from "./models/cloud-hsm-internal-failure-exception-error.js";
export {
  cloudHsmServiceExceptionSchema,
  type CloudHsmServiceException,
} from "./models/cloud-hsm-service-exception.js";
export {
  cloudHsmServiceExceptionErrorSchema,
  type CloudHsmServiceExceptionError,
} from "./models/cloud-hsm-service-exception-error.js";
export { clusterSchema, type Cluster } from "./models/cluster.js";
export {
  copyBackupToRegionRequestSchema,
  type CopyBackupToRegionRequest,
} from "./models/copy-backup-to-region-request.js";
export {
  copyBackupToRegionResponseSchema,
  type CopyBackupToRegionResponse,
} from "./models/copy-backup-to-region-response.js";
export { createClusterRequestSchema, type CreateClusterRequest } from "./models/create-cluster-request.js";
export { createClusterResponseSchema, type CreateClusterResponse } from "./models/create-cluster-response.js";
export { createHapgRequestSchema, type CreateHapgRequest } from "./models/create-hapg-request.js";
export { createHapgResponseSchema, type CreateHapgResponse } from "./models/create-hapg-response.js";
export { createHsmRequestSchema, type CreateHsmRequest } from "./models/create-hsm-request.js";
export { createHsmResponseSchema, type CreateHsmResponse } from "./models/create-hsm-response.js";
export {
  createLunaClientRequestSchema,
  type CreateLunaClientRequest,
} from "./models/create-luna-client-request.js";
export {
  createLunaClientResponseSchema,
  type CreateLunaClientResponse,
} from "./models/create-luna-client-response.js";
export { deleteBackupRequestSchema, type DeleteBackupRequest } from "./models/delete-backup-request.js";
export { deleteBackupResponseSchema, type DeleteBackupResponse } from "./models/delete-backup-response.js";
export { deleteClusterRequestSchema, type DeleteClusterRequest } from "./models/delete-cluster-request.js";
export { deleteClusterResponseSchema, type DeleteClusterResponse } from "./models/delete-cluster-response.js";
export { deleteHapgRequestSchema, type DeleteHapgRequest } from "./models/delete-hapg-request.js";
export { deleteHapgResponseSchema, type DeleteHapgResponse } from "./models/delete-hapg-response.js";
export { deleteHsmRequestSchema, type DeleteHsmRequest } from "./models/delete-hsm-request.js";
export { deleteHsmResponseSchema, type DeleteHsmResponse } from "./models/delete-hsm-response.js";
export {
  deleteLunaClientRequestSchema,
  type DeleteLunaClientRequest,
} from "./models/delete-luna-client-request.js";
export {
  deleteLunaClientResponseSchema,
  type DeleteLunaClientResponse,
} from "./models/delete-luna-client-response.js";
export {
  deleteResourcePolicyRequestSchema,
  type DeleteResourcePolicyRequest,
} from "./models/delete-resource-policy-request.js";
export {
  deleteResourcePolicyResponseSchema,
  type DeleteResourcePolicyResponse,
} from "./models/delete-resource-policy-response.js";
export {
  describeBackupsRequestSchema,
  type DescribeBackupsRequest,
} from "./models/describe-backups-request.js";
export {
  describeBackupsResponseSchema,
  type DescribeBackupsResponse,
} from "./models/describe-backups-response.js";
export {
  describeClustersRequestSchema,
  type DescribeClustersRequest,
} from "./models/describe-clusters-request.js";
export {
  describeClustersResponseSchema,
  type DescribeClustersResponse,
} from "./models/describe-clusters-response.js";
export { describeHapgRequestSchema, type DescribeHapgRequest } from "./models/describe-hapg-request.js";
export { describeHapgResponseSchema, type DescribeHapgResponse } from "./models/describe-hapg-response.js";
export { describeHsmRequestSchema, type DescribeHsmRequest } from "./models/describe-hsm-request.js";
export { describeHsmResponseSchema, type DescribeHsmResponse } from "./models/describe-hsm-response.js";
export {
  describeLunaClientRequestSchema,
  type DescribeLunaClientRequest,
} from "./models/describe-luna-client-request.js";
export {
  describeLunaClientResponseSchema,
  type DescribeLunaClientResponse,
} from "./models/describe-luna-client-response.js";
export { destinationBackupSchema, type DestinationBackup } from "./models/destination-backup.js";
export { getConfigRequestSchema, type GetConfigRequest } from "./models/get-config-request.js";
export { getConfigResponseSchema, type GetConfigResponse } from "./models/get-config-response.js";
export {
  getResourcePolicyRequestSchema,
  type GetResourcePolicyRequest,
} from "./models/get-resource-policy-request.js";
export {
  getResourcePolicyResponseSchema,
  type GetResourcePolicyResponse,
} from "./models/get-resource-policy-response.js";
export { hsmSchema, type Hsm } from "./models/hsm.js";
export {
  initializeClusterRequestSchema,
  type InitializeClusterRequest,
} from "./models/initialize-cluster-request.js";
export {
  initializeClusterResponseSchema,
  type InitializeClusterResponse,
} from "./models/initialize-cluster-response.js";
export {
  listAvailableZonesResponseSchema,
  type ListAvailableZonesResponse,
} from "./models/list-available-zones-response.js";
export { listHapgsRequestSchema, type ListHapgsRequest } from "./models/list-hapgs-request.js";
export { listHapgsResponseSchema, type ListHapgsResponse } from "./models/list-hapgs-response.js";
export { listHsmsRequestSchema, type ListHsmsRequest } from "./models/list-hsms-request.js";
export { listHsmsResponseSchema, type ListHsmsResponse } from "./models/list-hsms-response.js";
export {
  listLunaClientsRequestSchema,
  type ListLunaClientsRequest,
} from "./models/list-luna-clients-request.js";
export {
  listLunaClientsResponseSchema,
  type ListLunaClientsResponse,
} from "./models/list-luna-clients-response.js";
export {
  listTagsForResourceRequestSchema,
  type ListTagsForResourceRequest,
} from "./models/list-tags-for-resource-request.js";
export {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "./models/list-tags-for-resource-response.js";
export { listTagsRequestSchema, type ListTagsRequest } from "./models/list-tags-request.js";
export { listTagsResponseSchema, type ListTagsResponse } from "./models/list-tags-response.js";
export { Mode, modeSchema } from "./models/mode.js";
export {
  ModeAmazonCloudHsmClusterApi,
  modeAmazonCloudHsmClusterApiSchema,
} from "./models/mode-amazon-cloud-hsm-cluster-api.js";
export {
  ModeCreateClusterRequest,
  modeCreateClusterRequestSchema,
} from "./models/mode-create-cluster-request.js";
export {
  modifyBackupAttributesRequestSchema,
  type ModifyBackupAttributesRequest,
} from "./models/modify-backup-attributes-request.js";
export {
  modifyBackupAttributesResponseSchema,
  type ModifyBackupAttributesResponse,
} from "./models/modify-backup-attributes-response.js";
export { modifyClusterRequestSchema, type ModifyClusterRequest } from "./models/modify-cluster-request.js";
export { modifyClusterResponseSchema, type ModifyClusterResponse } from "./models/modify-cluster-response.js";
export { modifyHapgRequestSchema, type ModifyHapgRequest } from "./models/modify-hapg-request.js";
export { modifyHapgResponseSchema, type ModifyHapgResponse } from "./models/modify-hapg-response.js";
export { modifyHsmRequestSchema, type ModifyHsmRequest } from "./models/modify-hsm-request.js";
export { modifyHsmResponseSchema, type ModifyHsmResponse } from "./models/modify-hsm-response.js";
export {
  modifyLunaClientRequestSchema,
  type ModifyLunaClientRequest,
} from "./models/modify-luna-client-request.js";
export {
  modifyLunaClientResponseSchema,
  type ModifyLunaClientResponse,
} from "./models/modify-luna-client-response.js";
export { NetworkType, networkTypeSchema } from "./models/network-type.js";
export {
  NetworkTypeCreateClusterRequest,
  networkTypeCreateClusterRequestSchema,
} from "./models/network-type-create-cluster-request.js";
export {
  putResourcePolicyRequestSchema,
  type PutResourcePolicyRequest,
} from "./models/put-resource-policy-request.js";
export {
  putResourcePolicyResponseSchema,
  type PutResourcePolicyResponse,
} from "./models/put-resource-policy-response.js";
export {
  removeTagsFromResourceRequestSchema,
  type RemoveTagsFromResourceRequest,
} from "./models/remove-tags-from-resource-request.js";
export {
  removeTagsFromResourceResponseSchema,
  type RemoveTagsFromResourceResponse,
} from "./models/remove-tags-from-resource-response.js";
export { restoreBackupRequestSchema, type RestoreBackupRequest } from "./models/restore-backup-request.js";
export { restoreBackupResponseSchema, type RestoreBackupResponse } from "./models/restore-backup-response.js";
export { State, stateSchema } from "./models/state.js";
export {
  StateAmazonCloudHsmHapgApi,
  stateAmazonCloudHsmHapgApiSchema,
} from "./models/state-amazon-cloud-hsm-hapg-api.js";
export { StateCluster, stateClusterSchema } from "./models/state-cluster.js";
export { Status, statusSchema } from "./models/status.js";
export { SubscriptionType, subscriptionTypeSchema } from "./models/subscription-type.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { tagResourceRequestSchema, type TagResourceRequest } from "./models/tag-resource-request.js";
export { Type, typeSchema } from "./models/type.js";
export { untagResourceRequestSchema, type UntagResourceRequest } from "./models/untag-resource-request.js";
export { XAmzTarget, xAmzTargetSchema } from "./models/xamz-target.js";
export {
  XAmzTargetAmazonCloudHsmClusterApi,
  xAmzTargetAmazonCloudHsmClusterApiSchema,
} from "./models/xamz-target-amazon-cloud-hsm-cluster-api.js";
export {
  XAmzTargetAmazonCloudHsmHapgApi,
  xAmzTargetAmazonCloudHsmHapgApiSchema,
} from "./models/xamz-target-amazon-cloud-hsm-hapg-api.js";
export {
  XAmzTargetAmazonCloudHsmHsmApi,
  xAmzTargetAmazonCloudHsmHsmApiSchema,
} from "./models/xamz-target-amazon-cloud-hsm-hsm-api.js";
export {
  XAmzTargetAmazonCloudHsmLunaClientApi,
  xAmzTargetAmazonCloudHsmLunaClientApiSchema,
} from "./models/xamz-target-amazon-cloud-hsm-luna-client-api.js";
export {
  XAmzTargetAmazonCloudHsmOperationsApi,
  xAmzTargetAmazonCloudHsmOperationsApiSchema,
} from "./models/xamz-target-amazon-cloud-hsm-operations-api.js";
export {
  XAmzTargetAmazonCloudHsmResourcePolicyApi,
  xAmzTargetAmazonCloudHsmResourcePolicyApiSchema,
} from "./models/xamz-target-amazon-cloud-hsm-resource-policy-api.js";
export {
  XAmzTargetAmazonCloudHsmTagApi,
  xAmzTargetAmazonCloudHsmTagApiSchema,
} from "./models/xamz-target-amazon-cloud-hsm-tag-api.js";
export {
  XAmzTargetDeleteCluster,
  xAmzTargetDeleteClusterSchema,
} from "./models/xamz-target-delete-cluster.js";
export { XAmzTargetDeleteHapg, xAmzTargetDeleteHapgSchema } from "./models/xamz-target-delete-hapg.js";
export { XAmzTargetDeleteHsm, xAmzTargetDeleteHsmSchema } from "./models/xamz-target-delete-hsm.js";
export {
  XAmzTargetDeleteLunaClient,
  xAmzTargetDeleteLunaClientSchema,
} from "./models/xamz-target-delete-luna-client.js";
export {
  XAmzTargetDescribeBackups,
  xAmzTargetDescribeBackupsSchema,
} from "./models/xamz-target-describe-backups.js";
export {
  XAmzTargetDescribeClusters,
  xAmzTargetDescribeClustersSchema,
} from "./models/xamz-target-describe-clusters.js";
export { XAmzTargetDescribeHapg, xAmzTargetDescribeHapgSchema } from "./models/xamz-target-describe-hapg.js";
export { XAmzTargetDescribeHsm, xAmzTargetDescribeHsmSchema } from "./models/xamz-target-describe-hsm.js";
export {
  XAmzTargetDescribeLunaClient,
  xAmzTargetDescribeLunaClientSchema,
} from "./models/xamz-target-describe-luna-client.js";
export { XAmzTargetGetConfig, xAmzTargetGetConfigSchema } from "./models/xamz-target-get-config.js";
export {
  XAmzTargetGetResourcePolicy,
  xAmzTargetGetResourcePolicySchema,
} from "./models/xamz-target-get-resource-policy.js";
export {
  XAmzTargetInitializeCluster,
  xAmzTargetInitializeClusterSchema,
} from "./models/xamz-target-initialize-cluster.js";
export {
  XAmzTargetListAvailableZones,
  xAmzTargetListAvailableZonesSchema,
} from "./models/xamz-target-list-available-zones.js";
export { XAmzTargetListHapgs, xAmzTargetListHapgsSchema } from "./models/xamz-target-list-hapgs.js";
export { XAmzTargetListHsms, xAmzTargetListHsmsSchema } from "./models/xamz-target-list-hsms.js";
export {
  XAmzTargetListLunaClients,
  xAmzTargetListLunaClientsSchema,
} from "./models/xamz-target-list-luna-clients.js";
export { XAmzTargetListTags, xAmzTargetListTagsSchema } from "./models/xamz-target-list-tags.js";
export {
  XAmzTargetListTagsForResource,
  xAmzTargetListTagsForResourceSchema,
} from "./models/xamz-target-list-tags-for-resource.js";
export {
  XAmzTargetModifyBackupAttributes,
  xAmzTargetModifyBackupAttributesSchema,
} from "./models/xamz-target-modify-backup-attributes.js";
export {
  XAmzTargetModifyCluster,
  xAmzTargetModifyClusterSchema,
} from "./models/xamz-target-modify-cluster.js";
export { XAmzTargetModifyHapg, xAmzTargetModifyHapgSchema } from "./models/xamz-target-modify-hapg.js";
export { XAmzTargetModifyHsm, xAmzTargetModifyHsmSchema } from "./models/xamz-target-modify-hsm.js";
export {
  XAmzTargetModifyLunaClient,
  xAmzTargetModifyLunaClientSchema,
} from "./models/xamz-target-modify-luna-client.js";
export {
  XAmzTargetPutResourcePolicy,
  xAmzTargetPutResourcePolicySchema,
} from "./models/xamz-target-put-resource-policy.js";
export {
  XAmzTargetRemoveTagsFromResource,
  xAmzTargetRemoveTagsFromResourceSchema,
} from "./models/xamz-target-remove-tags-from-resource.js";
export {
  XAmzTargetRestoreBackup,
  xAmzTargetRestoreBackupSchema,
} from "./models/xamz-target-restore-backup.js";
export { XAmzTargetTagResource, xAmzTargetTagResourceSchema } from "./models/xamz-target-tag-resource.js";
export {
  XAmzTargetUntagResource,
  xAmzTargetUntagResourceSchema,
} from "./models/xamz-target-untag-resource.js";

export {
  CoreError as AmazonCloudhsmError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
