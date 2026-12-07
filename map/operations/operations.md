<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 7 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudhsm`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### copyBackupToRegion

- **Signature**: `copyBackupToRegion(request: Operations.CopyBackupToRegionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.CopyBackupToRegionError>`
- **Wire**: `POST /#CopyBackupToRegion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `Operations.CopyBackupToRegionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CopyBackupToRegionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudHsmOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudHsmOperationsApi` | `xAmzTargetAmazonCloudHsmOperationsApiSchema` | `src/models/xamz-target-amazon-cloud-hsm-operations-api.ts` |

### getConfig

- **Server**: `defaultAmazonCloudHsmHapgApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getConfig(request: Operations.GetConfigRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetConfigError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#GetConfig`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `Operations.GetConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetConfigRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetConfig` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetConfig` | `xAmzTargetGetConfigSchema` | `src/models/xamz-target-get-config.ts` |

### initializeCluster

- **Signature**: `initializeCluster(request: Operations.InitializeClusterRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.InitializeClusterError>`
- **Wire**: `POST /#InitializeCluster`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `Operations.InitializeClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.InitializeClusterRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetInitializeCluster` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetInitializeCluster` | `xAmzTargetInitializeClusterSchema` | `src/models/xamz-target-initialize-cluster.ts` |

### listAvailableZones

- **Server**: `defaultAmazonCloudHsmHapgApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAvailableZones(request: Operations.ListAvailableZonesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListAvailableZonesError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#ListAvailableZones`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `Operations.ListAvailableZonesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAvailableZonesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAvailableZones` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAvailableZones` | `xAmzTargetListAvailableZonesSchema` | `src/models/xamz-target-list-available-zones.ts` |

### modifyBackupAttributes

- **Signature**: `modifyBackupAttributes(request: Operations.ModifyBackupAttributesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ModifyBackupAttributesError>`
- **Wire**: `POST /#ModifyBackupAttributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `Operations.ModifyBackupAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ModifyBackupAttributesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetModifyBackupAttributes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetModifyBackupAttributes` | `xAmzTargetModifyBackupAttributesSchema` | `src/models/xamz-target-modify-backup-attributes.ts` |

### tagResource

- **Signature**: `tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `Operations.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### untagResource

- **Signature**: `untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `Operations.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

