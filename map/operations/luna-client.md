<!-- Generated file — do not edit; regenerated with the SDK. -->

# LunaClient — operations

Accessor: `client.lunaClient` · Source: `src/resources/luna-client.ts` · 5 operations · Request and error types: namespace `LunaClient`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudhsm`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLunaClient

- **Server**: `defaultAmazonCloudHsmHapgApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createLunaClient(request: LunaClient.CreateLunaClientRequestParams, options?: RequestOptions): ApiPromise<undefined, LunaClient.CreateLunaClientError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#CreateLunaClient`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `LunaClient.CreateLunaClientError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LunaClient.CreateLunaClientRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudHsmLunaClientApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudHsmLunaClientApi` | `xAmzTargetAmazonCloudHsmLunaClientApiSchema` | `src/models/xamz-target-amazon-cloud-hsm-luna-client-api.ts` |

### deleteLunaClient

- **Server**: `defaultAmazonCloudHsmHapgApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteLunaClient(request: LunaClient.DeleteLunaClientRequestParams, options?: RequestOptions): ApiPromise<undefined, LunaClient.DeleteLunaClientError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#DeleteLunaClient`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `LunaClient.DeleteLunaClientError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LunaClient.DeleteLunaClientRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteLunaClient` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteLunaClient` | `xAmzTargetDeleteLunaClientSchema` | `src/models/xamz-target-delete-luna-client.ts` |

### describeLunaClient

- **Server**: `defaultAmazonCloudHsmHapgApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeLunaClient(request: LunaClient.DescribeLunaClientRequestParams, options?: RequestOptions): ApiPromise<undefined, LunaClient.DescribeLunaClientError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#DescribeLunaClient`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `LunaClient.DescribeLunaClientError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LunaClient.DescribeLunaClientRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeLunaClient` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeLunaClient` | `xAmzTargetDescribeLunaClientSchema` | `src/models/xamz-target-describe-luna-client.ts` |

### listLunaClients

- **Server**: `defaultAmazonCloudHsmHapgApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listLunaClients(request: LunaClient.ListLunaClientsRequestParams, options?: RequestOptions): ApiPromise<undefined, LunaClient.ListLunaClientsError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#ListLunaClients`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `LunaClient.ListLunaClientsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LunaClient.ListLunaClientsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListLunaClients` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListLunaClients` | `xAmzTargetListLunaClientsSchema` | `src/models/xamz-target-list-luna-clients.ts` |

### modifyLunaClient

- **Server**: `defaultAmazonCloudHsmHapgApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `modifyLunaClient(request: LunaClient.ModifyLunaClientRequestParams, options?: RequestOptions): ApiPromise<undefined, LunaClient.ModifyLunaClientError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#ModifyLunaClient`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `LunaClient.ModifyLunaClientError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LunaClient.ModifyLunaClientRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetModifyLunaClient` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetModifyLunaClient` | `xAmzTargetModifyLunaClientSchema` | `src/models/xamz-target-modify-luna-client.ts` |

