# Reference

> Source: [AmazonCloudhsmClient](src/client.ts)

## BackupApi

> Source: [BackupApi](src/resources/backup-api.ts)

<details>
<summary><code>deleteBackup(request: BackupApi.DeleteBackupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BackupApi.DeleteBackupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specified CloudHSM backup. A backup can be restored up to 7 days after the DeleteBackup request is made. For more information on restoring a backup, see RestoreBackup. Cross-account use: No. You cannot perform this operation on an CloudHSM backup in a different Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.backupApi.deleteBackup({ xAmzTarget: XAmzTarget.BaldrApiServiceDeleteBackup });
} catch (err) {
  // TODO: Handle 'err' of type BackupApi.DeleteBackupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.backupApi
  .deleteBackup({ xAmzTarget: XAmzTarget.BaldrApiServiceDeleteBackup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.backupApi.deleteBackup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BackupApi.DeleteBackupError](src/resources/backup-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.backupApi.deleteBackup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BackupApi.DeleteBackupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeBackups(request: BackupApi.DescribeBackupsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BackupApi.DescribeBackupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about backups of CloudHSM clusters. Lists either the backups you own or the backups shared with you when the Shared parameter is true. This is a paginated operation, which means that each response might contain only a subset of all the backups. When the response contains only a subset of backups, it includes a NextToken value. Use this value in a subsequent DescribeBackups request to get more backups. When you receive a response with no NextToken (or an empty or null value), that means there are no more backups to get. Cross-account use: Yes. Customers can describe backups in other Amazon Web Services accounts that are shared with them.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.backupApi.describeBackups({
    xAmzTarget: XAmzTargetDescribeBackups.BaldrApiServiceDescribeBackups,
  });
} catch (err) {
  // TODO: Handle 'err' of type BackupApi.DescribeBackupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.backupApi
  .describeBackups({ xAmzTarget: XAmzTargetDescribeBackups.BaldrApiServiceDescribeBackups })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeBackups](src/models/xamz-target-describe-backups.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.backupApi.describeBackups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BackupApi.DescribeBackupsError](src/resources/backup-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.backupApi.describeBackups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BackupApi.DescribeBackupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>restoreBackup(request: BackupApi.RestoreBackupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BackupApi.RestoreBackupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Restores a specified CloudHSM backup that is in the PENDING_DELETION state. For more information on deleting a backup, see DeleteBackup. Cross-account use: No. You cannot perform this operation on an CloudHSM backup in a different Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.backupApi.restoreBackup({ xAmzTarget: XAmzTargetRestoreBackup.BaldrApiServiceRestoreBackup });
} catch (err) {
  // TODO: Handle 'err' of type BackupApi.RestoreBackupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.backupApi
  .restoreBackup({ xAmzTarget: XAmzTargetRestoreBackup.BaldrApiServiceRestoreBackup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRestoreBackup](src/models/xamz-target-restore-backup.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.backupApi.restoreBackup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BackupApi.RestoreBackupError](src/resources/backup-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.backupApi.restoreBackup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BackupApi.RestoreBackupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ClusterApi

> Source: [ClusterApi](src/resources/cluster-api.ts)

<details>
<summary><code>createCluster(request: ClusterApi.CreateClusterRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ClusterApi.CreateClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new CloudHSM cluster. Cross-account use: Yes. To perform this operation with an CloudHSM backup in a different AWS account, specify the full backup ARN in the value of the SourceBackupId parameter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.clusterApi.createCluster({
    xAmzTarget: XAmzTargetAmazonCloudHsmClusterApi.BaldrApiServiceCreateCluster,
  });
} catch (err) {
  // TODO: Handle 'err' of type ClusterApi.CreateClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusterApi
  .createCluster({ xAmzTarget: XAmzTargetAmazonCloudHsmClusterApi.BaldrApiServiceCreateCluster })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudHsmClusterApi](src/models/xamz-target-amazon-cloud-hsm-cluster-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusterApi.createCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ClusterApi.CreateClusterError](src/resources/cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusterApi.createCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ClusterApi.CreateClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCluster(request: ClusterApi.DeleteClusterRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ClusterApi.DeleteClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified CloudHSM cluster. Before you can delete a cluster, you must delete all HSMs in the cluster. To see if the cluster contains any HSMs, use DescribeClusters. To delete an HSM, use DeleteHsm. Cross-account use: No. You cannot perform this operation on an CloudHSM cluster in a different Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.clusterApi.deleteCluster({ xAmzTarget: XAmzTargetDeleteCluster.BaldrApiServiceDeleteCluster });
} catch (err) {
  // TODO: Handle 'err' of type ClusterApi.DeleteClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusterApi
  .deleteCluster({ xAmzTarget: XAmzTargetDeleteCluster.BaldrApiServiceDeleteCluster })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteCluster](src/models/xamz-target-delete-cluster.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusterApi.deleteCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ClusterApi.DeleteClusterError](src/resources/cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusterApi.deleteCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ClusterApi.DeleteClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeClusters(request: ClusterApi.DescribeClustersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ClusterApi.DescribeClustersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about CloudHSM clusters. This is a paginated operation, which means that each response might contain only a subset of all the clusters. When the response contains only a subset of clusters, it includes a NextToken value. Use this value in a subsequent DescribeClusters request to get more clusters. When you receive a response with no NextToken (or an empty or null value), that means there are no more clusters to get. Cross-account use: No. You cannot perform this operation on CloudHSM clusters in a different Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.clusterApi.describeClusters({
    xAmzTarget: XAmzTargetDescribeClusters.BaldrApiServiceDescribeClusters,
  });
} catch (err) {
  // TODO: Handle 'err' of type ClusterApi.DescribeClustersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusterApi
  .describeClusters({ xAmzTarget: XAmzTargetDescribeClusters.BaldrApiServiceDescribeClusters })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeClusters](src/models/xamz-target-describe-clusters.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusterApi.describeClusters(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ClusterApi.DescribeClustersError](src/resources/cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusterApi.describeClusters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ClusterApi.DescribeClustersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyCluster(request: ClusterApi.ModifyClusterRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ClusterApi.ModifyClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies CloudHSM cluster. Cross-account use: No. You cannot perform this operation on an CloudHSM cluster in a different Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.clusterApi.modifyCluster({ xAmzTarget: XAmzTargetModifyCluster.BaldrApiServiceModifyCluster });
} catch (err) {
  // TODO: Handle 'err' of type ClusterApi.ModifyClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusterApi
  .modifyCluster({ xAmzTarget: XAmzTargetModifyCluster.BaldrApiServiceModifyCluster })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyCluster](src/models/xamz-target-modify-cluster.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusterApi.modifyCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ClusterApi.ModifyClusterError](src/resources/cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusterApi.modifyCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ClusterApi.ModifyClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hapg

> Source: [Hapg](src/resources/hapg.ts)

<details>
<summary><code>createHapg(request: Hapg.CreateHapgRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Hapg.CreateHapgError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User Guide, and the AWS CloudHSM API Reference. Creates a high-availability partition group. A high-availability partition group is a group of partitions that spans multiple physical HSMs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.hapg.createHapg({
    xAmzTarget: XAmzTargetAmazonCloudHsmHapgApi.CloudHsmFrontendServiceCreateHapg,
  });
} catch (err) {
  // TODO: Handle 'err' of type Hapg.CreateHapgError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hapg
  .createHapg({ xAmzTarget: XAmzTargetAmazonCloudHsmHapgApi.CloudHsmFrontendServiceCreateHapg })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudHsmHapgApi](src/models/xamz-target-amazon-cloud-hsm-hapg-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hapg.createHapg(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Hapg.CreateHapgError](src/resources/hapg.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hapg.createHapg(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Hapg.CreateHapgError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteHapg(request: Hapg.DeleteHapgRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Hapg.DeleteHapgError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User Guide, and the AWS CloudHSM API Reference. Deletes a high-availability partition group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.hapg.deleteHapg({ xAmzTarget: XAmzTargetDeleteHapg.CloudHsmFrontendServiceDeleteHapg });
} catch (err) {
  // TODO: Handle 'err' of type Hapg.DeleteHapgError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hapg
  .deleteHapg({ xAmzTarget: XAmzTargetDeleteHapg.CloudHsmFrontendServiceDeleteHapg })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteHapg](src/models/xamz-target-delete-hapg.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hapg.deleteHapg(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Hapg.DeleteHapgError](src/resources/hapg.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hapg.deleteHapg(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Hapg.DeleteHapgError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeHapg(request: Hapg.DescribeHapgRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Hapg.DescribeHapgError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User Guide, and the AWS CloudHSM API Reference. Retrieves information about a high-availability partition group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.hapg.describeHapg({ xAmzTarget: XAmzTargetDescribeHapg.CloudHsmFrontendServiceDescribeHapg });
} catch (err) {
  // TODO: Handle 'err' of type Hapg.DescribeHapgError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hapg
  .describeHapg({ xAmzTarget: XAmzTargetDescribeHapg.CloudHsmFrontendServiceDescribeHapg })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeHapg](src/models/xamz-target-describe-hapg.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hapg.describeHapg(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Hapg.DescribeHapgError](src/resources/hapg.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hapg.describeHapg(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Hapg.DescribeHapgError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listHapgs(request: Hapg.ListHapgsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Hapg.ListHapgsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User Guide, and the AWS CloudHSM API Reference. Lists the high-availability partition groups for the account. This operation supports pagination with the use of the NextToken member. If more results are available, the NextToken member of the response contains a token that you pass in the next call to ListHapgs to retrieve the next set of items.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.hapg.listHapgs({ xAmzTarget: XAmzTargetListHapgs.CloudHsmFrontendServiceListHapgs });
} catch (err) {
  // TODO: Handle 'err' of type Hapg.ListHapgsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hapg
  .listHapgs({ xAmzTarget: XAmzTargetListHapgs.CloudHsmFrontendServiceListHapgs })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListHapgs](src/models/xamz-target-list-hapgs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hapg.listHapgs(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Hapg.ListHapgsError](src/resources/hapg.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hapg.listHapgs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Hapg.ListHapgsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyHapg(request: Hapg.ModifyHapgRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Hapg.ModifyHapgError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User Guide, and the AWS CloudHSM API Reference. Modifies an existing high-availability partition group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.hapg.modifyHapg({ xAmzTarget: XAmzTargetModifyHapg.CloudHsmFrontendServiceModifyHapg });
} catch (err) {
  // TODO: Handle 'err' of type Hapg.ModifyHapgError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hapg
  .modifyHapg({ xAmzTarget: XAmzTargetModifyHapg.CloudHsmFrontendServiceModifyHapg })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyHapg](src/models/xamz-target-modify-hapg.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hapg.modifyHapg(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Hapg.ModifyHapgError](src/resources/hapg.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hapg.modifyHapg(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Hapg.ModifyHapgError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## HsmApi

> Source: [HsmApi](src/resources/hsm-api.ts)

<details>
<summary><code>createHsm(request: HsmApi.CreateHsmRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, HsmApi.CreateHsmError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User Guide, and the AWS CloudHSM API Reference. Creates an uninitialized HSM instance. There is an upfront fee charged for each HSM instance that you create with the CreateHsm operation. If you accidentally provision an HSM and want to request a refund, delete the instance using the DeleteHsm operation, go to the AWS Support Center, create a new case, and select Account and Billing Support. It can take up to 20 minutes to create and provision an HSM. You can monitor the status of the HSM with the DescribeHsm operation. The HSM is ready to be initialized when the status changes to RUNNING.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.hsmApi.createHsm({
    xAmzTarget: XAmzTargetAmazonCloudHsmHsmApi.CloudHsmFrontendServiceCreateHsm,
  });
} catch (err) {
  // TODO: Handle 'err' of type HsmApi.CreateHsmError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hsmApi
  .createHsm({ xAmzTarget: XAmzTargetAmazonCloudHsmHsmApi.CloudHsmFrontendServiceCreateHsm })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudHsmHsmApi](src/models/xamz-target-amazon-cloud-hsm-hsm-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hsmApi.createHsm(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[HsmApi.CreateHsmError](src/resources/hsm-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hsmApi.createHsm(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, HsmApi.CreateHsmError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteHsm(request: HsmApi.DeleteHsmRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, HsmApi.DeleteHsmError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User Guide, and the AWS CloudHSM API Reference. Deletes an HSM. After completion, this operation cannot be undone and your key material cannot be recovered.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.hsmApi.deleteHsm({ xAmzTarget: XAmzTargetDeleteHsm.CloudHsmFrontendServiceDeleteHsm });
} catch (err) {
  // TODO: Handle 'err' of type HsmApi.DeleteHsmError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hsmApi
  .deleteHsm({ xAmzTarget: XAmzTargetDeleteHsm.CloudHsmFrontendServiceDeleteHsm })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteHsm](src/models/xamz-target-delete-hsm.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hsmApi.deleteHsm(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[HsmApi.DeleteHsmError](src/resources/hsm-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hsmApi.deleteHsm(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, HsmApi.DeleteHsmError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeHsm(request: HsmApi.DescribeHsmRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, HsmApi.DescribeHsmError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User Guide, and the AWS CloudHSM API Reference. Retrieves information about an HSM. You can identify the HSM by its ARN or its serial number.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.hsmApi.describeHsm({ xAmzTarget: XAmzTargetDescribeHsm.CloudHsmFrontendServiceDescribeHsm });
} catch (err) {
  // TODO: Handle 'err' of type HsmApi.DescribeHsmError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hsmApi
  .describeHsm({ xAmzTarget: XAmzTargetDescribeHsm.CloudHsmFrontendServiceDescribeHsm })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeHsm](src/models/xamz-target-describe-hsm.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hsmApi.describeHsm(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[HsmApi.DescribeHsmError](src/resources/hsm-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hsmApi.describeHsm(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, HsmApi.DescribeHsmError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listHsms(request: HsmApi.ListHsmsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, HsmApi.ListHsmsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User Guide, and the AWS CloudHSM API Reference. Retrieves the identifiers of all of the HSMs provisioned for the current customer. This operation supports pagination with the use of the NextToken member. If more results are available, the NextToken member of the response contains a token that you pass in the next call to ListHsms to retrieve the next set of items.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.hsmApi.listHsms({ xAmzTarget: XAmzTargetListHsms.CloudHsmFrontendServiceListHsms });
} catch (err) {
  // TODO: Handle 'err' of type HsmApi.ListHsmsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hsmApi
  .listHsms({ xAmzTarget: XAmzTargetListHsms.CloudHsmFrontendServiceListHsms })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListHsms](src/models/xamz-target-list-hsms.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hsmApi.listHsms(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[HsmApi.ListHsmsError](src/resources/hsm-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hsmApi.listHsms(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, HsmApi.ListHsmsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyHsm(request: HsmApi.ModifyHsmRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, HsmApi.ModifyHsmError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User Guide, and the AWS CloudHSM API Reference. Modifies an HSM. This operation can result in the HSM being offline for up to 15 minutes while the AWS CloudHSM service is reconfigured. If you are modifying a production HSM, you should ensure that your AWS CloudHSM service is configured for high availability, and consider executing this operation during a maintenance window.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.hsmApi.modifyHsm({ xAmzTarget: XAmzTargetModifyHsm.CloudHsmFrontendServiceModifyHsm });
} catch (err) {
  // TODO: Handle 'err' of type HsmApi.ModifyHsmError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hsmApi
  .modifyHsm({ xAmzTarget: XAmzTargetModifyHsm.CloudHsmFrontendServiceModifyHsm })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyHsm](src/models/xamz-target-modify-hsm.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hsmApi.modifyHsm(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[HsmApi.ModifyHsmError](src/resources/hsm-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hsmApi.modifyHsm(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, HsmApi.ModifyHsmError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LunaClient

> Source: [LunaClient](src/resources/luna-client.ts)

<details>
<summary><code>createLunaClient(request: LunaClient.CreateLunaClientRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LunaClient.CreateLunaClientError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User Guide, and the AWS CloudHSM API Reference. Creates an HSM client.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.lunaClient.createLunaClient({
    xAmzTarget: XAmzTargetAmazonCloudHsmLunaClientApi.CloudHsmFrontendServiceCreateLunaClient,
  });
} catch (err) {
  // TODO: Handle 'err' of type LunaClient.CreateLunaClientError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lunaClient
  .createLunaClient({
    xAmzTarget: XAmzTargetAmazonCloudHsmLunaClientApi.CloudHsmFrontendServiceCreateLunaClient,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudHsmLunaClientApi](src/models/xamz-target-amazon-cloud-hsm-luna-client-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lunaClient.createLunaClient(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LunaClient.CreateLunaClientError](src/resources/luna-client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lunaClient.createLunaClient(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LunaClient.CreateLunaClientError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLunaClient(request: LunaClient.DeleteLunaClientRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LunaClient.DeleteLunaClientError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User Guide, and the AWS CloudHSM API Reference. Deletes a client.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.lunaClient.deleteLunaClient({
    xAmzTarget: XAmzTargetDeleteLunaClient.CloudHsmFrontendServiceDeleteLunaClient,
  });
} catch (err) {
  // TODO: Handle 'err' of type LunaClient.DeleteLunaClientError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lunaClient
  .deleteLunaClient({ xAmzTarget: XAmzTargetDeleteLunaClient.CloudHsmFrontendServiceDeleteLunaClient })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteLunaClient](src/models/xamz-target-delete-luna-client.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lunaClient.deleteLunaClient(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LunaClient.DeleteLunaClientError](src/resources/luna-client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lunaClient.deleteLunaClient(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LunaClient.DeleteLunaClientError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeLunaClient(request: LunaClient.DescribeLunaClientRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LunaClient.DescribeLunaClientError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User Guide, and the AWS CloudHSM API Reference. Retrieves information about an HSM client.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.lunaClient.describeLunaClient({
    xAmzTarget: XAmzTargetDescribeLunaClient.CloudHsmFrontendServiceDescribeLunaClient,
  });
} catch (err) {
  // TODO: Handle 'err' of type LunaClient.DescribeLunaClientError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lunaClient
  .describeLunaClient({ xAmzTarget: XAmzTargetDescribeLunaClient.CloudHsmFrontendServiceDescribeLunaClient })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeLunaClient](src/models/xamz-target-describe-luna-client.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lunaClient.describeLunaClient(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LunaClient.DescribeLunaClientError](src/resources/luna-client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lunaClient.describeLunaClient(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LunaClient.DescribeLunaClientError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLunaClients(request: LunaClient.ListLunaClientsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LunaClient.ListLunaClientsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User Guide, and the AWS CloudHSM API Reference. Lists all of the clients. This operation supports pagination with the use of the NextToken member. If more results are available, the NextToken member of the response contains a token that you pass in the next call to ListLunaClients to retrieve the next set of items.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.lunaClient.listLunaClients({
    xAmzTarget: XAmzTargetListLunaClients.CloudHsmFrontendServiceListLunaClients,
  });
} catch (err) {
  // TODO: Handle 'err' of type LunaClient.ListLunaClientsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lunaClient
  .listLunaClients({ xAmzTarget: XAmzTargetListLunaClients.CloudHsmFrontendServiceListLunaClients })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListLunaClients](src/models/xamz-target-list-luna-clients.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lunaClient.listLunaClients(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LunaClient.ListLunaClientsError](src/resources/luna-client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lunaClient.listLunaClients(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LunaClient.ListLunaClientsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyLunaClient(request: LunaClient.ModifyLunaClientRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LunaClient.ModifyLunaClientError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User Guide, and the AWS CloudHSM API Reference. Modifies the certificate used by the client. This action can potentially start a workflow to install the new certificate on the client's HSMs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.lunaClient.modifyLunaClient({
    xAmzTarget: XAmzTargetModifyLunaClient.CloudHsmFrontendServiceModifyLunaClient,
  });
} catch (err) {
  // TODO: Handle 'err' of type LunaClient.ModifyLunaClientError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lunaClient
  .modifyLunaClient({ xAmzTarget: XAmzTargetModifyLunaClient.CloudHsmFrontendServiceModifyLunaClient })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyLunaClient](src/models/xamz-target-modify-luna-client.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lunaClient.modifyLunaClient(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LunaClient.ModifyLunaClientError](src/resources/luna-client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lunaClient.modifyLunaClient(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LunaClient.ModifyLunaClientError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>copyBackupToRegion(request: Operations.CopyBackupToRegionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CopyBackupToRegionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Copy an CloudHSM cluster backup to a different region. Cross-account use: No. You cannot perform this operation on an CloudHSM backup in a different Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.copyBackupToRegion({
    xAmzTarget: XAmzTargetAmazonCloudHsmOperationsApi.BaldrApiServiceCopyBackupToRegion,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CopyBackupToRegionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .copyBackupToRegion({ xAmzTarget: XAmzTargetAmazonCloudHsmOperationsApi.BaldrApiServiceCopyBackupToRegion })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudHsmOperationsApi](src/models/xamz-target-amazon-cloud-hsm-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.copyBackupToRegion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CopyBackupToRegionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.copyBackupToRegion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CopyBackupToRegionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getConfig(request: Operations.GetConfigRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User Guide, and the AWS CloudHSM API Reference. Gets the configuration files necessary to connect to all high availability partition groups the client is associated with.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getConfig({ xAmzTarget: XAmzTargetGetConfig.CloudHsmFrontendServiceGetConfig });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getConfig({ xAmzTarget: XAmzTargetGetConfig.CloudHsmFrontendServiceGetConfig })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetConfig](src/models/xamz-target-get-config.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getConfig(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetConfigError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetConfigError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>initializeCluster(request: Operations.InitializeClusterRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.InitializeClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Claims an CloudHSM cluster by submitting the cluster certificate issued by your issuing certificate authority (CA) and the CA's root certificate. Before you can claim a cluster, you must sign the cluster's certificate signing request (CSR) with your issuing CA. To get the cluster's CSR, use DescribeClusters. Cross-account use: No. You cannot perform this operation on an CloudHSM cluster in a different Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.initializeCluster({
    xAmzTarget: XAmzTargetInitializeCluster.BaldrApiServiceInitializeCluster,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.InitializeClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .initializeCluster({ xAmzTarget: XAmzTargetInitializeCluster.BaldrApiServiceInitializeCluster })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetInitializeCluster](src/models/xamz-target-initialize-cluster.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.initializeCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.InitializeClusterError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.initializeCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.InitializeClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAvailableZones(request: Operations.ListAvailableZonesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListAvailableZonesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User Guide, and the AWS CloudHSM API Reference. Lists the Availability Zones that have available AWS CloudHSM capacity.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listAvailableZones({
    xAmzTarget: XAmzTargetListAvailableZones.CloudHsmFrontendServiceListAvailableZones,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAvailableZonesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAvailableZones({ xAmzTarget: XAmzTargetListAvailableZones.CloudHsmFrontendServiceListAvailableZones })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAvailableZones](src/models/xamz-target-list-available-zones.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAvailableZones(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListAvailableZonesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAvailableZones(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListAvailableZonesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyBackupAttributes(request: Operations.ModifyBackupAttributesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ModifyBackupAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies attributes for CloudHSM backup. Cross-account use: No. You cannot perform this operation on an CloudHSM backup in a different Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.modifyBackupAttributes({
    xAmzTarget: XAmzTargetModifyBackupAttributes.BaldrApiServiceModifyBackupAttributes,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ModifyBackupAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .modifyBackupAttributes({
    xAmzTarget: XAmzTargetModifyBackupAttributes.BaldrApiServiceModifyBackupAttributes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyBackupAttributes](src/models/xamz-target-modify-backup-attributes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.modifyBackupAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ModifyBackupAttributesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.modifyBackupAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ModifyBackupAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or overwrites one or more tags for the specified CloudHSM cluster. Cross-account use: No. You cannot perform this operation on an CloudHSM resource in a different Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.tagResource({ xAmzTarget: XAmzTargetTagResource.BaldrApiServiceTagResource });
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .tagResource({ xAmzTarget: XAmzTargetTagResource.BaldrApiServiceTagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.TagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified tag or tags from the specified CloudHSM cluster. Cross-account use: No. You cannot perform this operation on an CloudHSM resource in a different Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.untagResource({ xAmzTarget: XAmzTargetUntagResource.BaldrApiServiceUntagResource });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.BaldrApiServiceUntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UntagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ResourcePolicy

> Source: [ResourcePolicy](src/resources/resource-policy.ts)

<details>
<summary><code>deleteResourcePolicy(request: ResourcePolicy.DeleteResourcePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ResourcePolicy.DeleteResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an CloudHSM resource policy. Deleting a resource policy will result in the resource being unshared and removed from any RAM resource shares. Deleting the resource policy attached to a backup will not impact any clusters created from that backup. Cross-account use: No. You cannot perform this operation on an CloudHSM resource in a different Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resourcePolicy.deleteResourcePolicy({
    xAmzTarget: XAmzTargetAmazonCloudHsmResourcePolicyApi.BaldrApiServiceDeleteResourcePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type ResourcePolicy.DeleteResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourcePolicy
  .deleteResourcePolicy({
    xAmzTarget: XAmzTargetAmazonCloudHsmResourcePolicyApi.BaldrApiServiceDeleteResourcePolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudHsmResourcePolicyApi](src/models/xamz-target-amazon-cloud-hsm-resource-policy-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourcePolicy.deleteResourcePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ResourcePolicy.DeleteResourcePolicyError](src/resources/resource-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourcePolicy.deleteResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ResourcePolicy.DeleteResourcePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getResourcePolicy(request: ResourcePolicy.GetResourcePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ResourcePolicy.GetResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the resource policy document attached to a given resource. Cross-account use: No. You cannot perform this operation on an CloudHSM resource in a different Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resourcePolicy.getResourcePolicy({
    xAmzTarget: XAmzTargetGetResourcePolicy.BaldrApiServiceGetResourcePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type ResourcePolicy.GetResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourcePolicy
  .getResourcePolicy({ xAmzTarget: XAmzTargetGetResourcePolicy.BaldrApiServiceGetResourcePolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetResourcePolicy](src/models/xamz-target-get-resource-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourcePolicy.getResourcePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ResourcePolicy.GetResourcePolicyError](src/resources/resource-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourcePolicy.getResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ResourcePolicy.GetResourcePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putResourcePolicy(request: ResourcePolicy.PutResourcePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ResourcePolicy.PutResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates an CloudHSM resource policy. A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your CloudHSM resources. The following resources support CloudHSM resource policies: Backup - The resource policy allows you to describe the backup and restore a cluster from the backup in another Amazon Web Services account. In order to share a backup, it must be in a 'READY' state and you must own it. While you can share a backup using the CloudHSM PutResourcePolicy operation, we recommend using Resource Access Manager (RAM) instead. Using RAM provides multiple benefits as it creates the policy for you, allows multiple resources to be shared at one time, and increases the discoverability of shared resources. If you use PutResourcePolicy and want consumers to be able to describe the backups you share with them, you must promote the backup to a standard RAM Resource Share using the RAM PromoteResourceShareCreatedFromPolicy API operation. For more information, see Working with shared backups in the CloudHSM User Guide Cross-account use: No. You cannot perform this operation on an CloudHSM resource in a different Amazon Web

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resourcePolicy.putResourcePolicy({
    xAmzTarget: XAmzTargetPutResourcePolicy.BaldrApiServicePutResourcePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type ResourcePolicy.PutResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourcePolicy
  .putResourcePolicy({ xAmzTarget: XAmzTargetPutResourcePolicy.BaldrApiServicePutResourcePolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutResourcePolicy](src/models/xamz-target-put-resource-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourcePolicy.putResourcePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ResourcePolicy.PutResourcePolicyError](src/resources/resource-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourcePolicy.putResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ResourcePolicy.PutResourcePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TagApi

> Source: [TagApi](src/resources/tag-api.ts)

<details>
<summary><code>addTagsToResource(request: TagApi.AddTagsToResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TagApi.AddTagsToResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User Guide, and the AWS CloudHSM API Reference. Adds or overwrites one or more tags for the specified AWS CloudHSM resource. Each tag consists of a key and a value. Tag keys must be unique to each resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tagApi.addTagsToResource({
    xAmzTarget: XAmzTargetAmazonCloudHsmTagApi.CloudHsmFrontendServiceAddTagsToResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type TagApi.AddTagsToResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagApi
  .addTagsToResource({ xAmzTarget: XAmzTargetAmazonCloudHsmTagApi.CloudHsmFrontendServiceAddTagsToResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudHsmTagApi](src/models/xamz-target-amazon-cloud-hsm-tag-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagApi.addTagsToResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TagApi.AddTagsToResourceError](src/resources/tag-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagApi.addTagsToResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TagApi.AddTagsToResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTags(request: TagApi.ListTagsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TagApi.ListTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of tags for the specified CloudHSM cluster. This is a paginated operation, which means that each response might contain only a subset of all the tags. When the response contains only a subset of tags, it includes a NextToken value. Use this value in a subsequent ListTags request to get more tags. When you receive a response with no NextToken (or an empty or null value), that means there are no more tags to get. Cross-account use: No. You cannot perform this operation on an CloudHSM resource in a different Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tagApi.listTags({ xAmzTarget: XAmzTargetListTags.BaldrApiServiceListTags });
} catch (err) {
  // TODO: Handle 'err' of type TagApi.ListTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagApi
  .listTags({ xAmzTarget: XAmzTargetListTags.BaldrApiServiceListTags })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTags](src/models/xamz-target-list-tags.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagApi.listTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TagApi.ListTagsError](src/resources/tag-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagApi.listTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TagApi.ListTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: TagApi.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TagApi.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User Guide, and the AWS CloudHSM API Reference. Returns a list of all tags for the specified AWS CloudHSM resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tagApi.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.CloudHsmFrontendServiceListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type TagApi.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagApi
  .listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.CloudHsmFrontendServiceListTagsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagApi.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TagApi.ListTagsForResourceError](src/resources/tag-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagApi.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TagApi.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeTagsFromResource(request: TagApi.RemoveTagsFromResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TagApi.RemoveTagsFromResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User Guide, and the AWS CloudHSM API Reference. Removes one or more tags from the specified AWS CloudHSM resource. To remove a tag, specify only the tag key to remove (not the value). To overwrite the value for an existing tag, use AddTagsToResource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tagApi.removeTagsFromResource({
    xAmzTarget: XAmzTargetRemoveTagsFromResource.CloudHsmFrontendServiceRemoveTagsFromResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type TagApi.RemoveTagsFromResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagApi
  .removeTagsFromResource({
    xAmzTarget: XAmzTargetRemoveTagsFromResource.CloudHsmFrontendServiceRemoveTagsFromResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRemoveTagsFromResource](src/models/xamz-target-remove-tags-from-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagApi.removeTagsFromResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TagApi.RemoveTagsFromResourceError](src/resources/tag-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagApi.removeTagsFromResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TagApi.RemoveTagsFromResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudhsmError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

