<!-- Generated file — do not edit; regenerated with the SDK. -->

# BackupApi — operations

Accessor: `client.backupApi` · Source: `src/resources/backup-api.ts` · 3 operations · Request and error types: namespace `BackupApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudhsm`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteBackup

- **Signature**: `deleteBackup(request: BackupApi.DeleteBackupRequestParams, options?: RequestOptions): ApiPromise<undefined, BackupApi.DeleteBackupError>`
- **Wire**: `POST /#DeleteBackup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `BackupApi.DeleteBackupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BackupApi.DeleteBackupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### describeBackups

- **Signature**: `describeBackups(request: BackupApi.DescribeBackupsRequestParams, options?: RequestOptions): ApiPromise<undefined, BackupApi.DescribeBackupsError>`
- **Wire**: `POST /#DescribeBackups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `BackupApi.DescribeBackupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BackupApi.DescribeBackupsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeBackups` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeBackups` | `xAmzTargetDescribeBackupsSchema` | `src/models/xamz-target-describe-backups.ts` |

### restoreBackup

- **Signature**: `restoreBackup(request: BackupApi.RestoreBackupRequestParams, options?: RequestOptions): ApiPromise<undefined, BackupApi.RestoreBackupError>`
- **Wire**: `POST /#RestoreBackup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `BackupApi.RestoreBackupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BackupApi.RestoreBackupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRestoreBackup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRestoreBackup` | `xAmzTargetRestoreBackupSchema` | `src/models/xamz-target-restore-backup.ts` |

