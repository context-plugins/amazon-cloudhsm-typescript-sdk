<!-- Generated file — do not edit; regenerated with the SDK. -->

# HsmApi — operations

Accessor: `client.hsmApi` · Source: `src/resources/hsm-api.ts` · 5 operations · Request and error types: namespace `HsmApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudhsm`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createHsm

- **Server**: `defaultAmazonCloudHsmHapgApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createHsm(request: HsmApi.CreateHsmRequestParams, options?: RequestOptions): ApiPromise<undefined, HsmApi.CreateHsmError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#CreateHsm`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `HsmApi.CreateHsmError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HsmApi.CreateHsmRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudHsmHsmApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudHsmHsmApi` | `xAmzTargetAmazonCloudHsmHsmApiSchema` | `src/models/xamz-target-amazon-cloud-hsm-hsm-api.ts` |

### deleteHsm

- **Server**: `defaultAmazonCloudHsmHapgApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteHsm(request: HsmApi.DeleteHsmRequestParams, options?: RequestOptions): ApiPromise<undefined, HsmApi.DeleteHsmError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#DeleteHsm`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `HsmApi.DeleteHsmError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HsmApi.DeleteHsmRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteHsm` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteHsm` | `xAmzTargetDeleteHsmSchema` | `src/models/xamz-target-delete-hsm.ts` |

### describeHsm

- **Server**: `defaultAmazonCloudHsmHapgApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeHsm(request: HsmApi.DescribeHsmRequestParams, options?: RequestOptions): ApiPromise<undefined, HsmApi.DescribeHsmError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#DescribeHsm`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `HsmApi.DescribeHsmError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HsmApi.DescribeHsmRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeHsm` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeHsm` | `xAmzTargetDescribeHsmSchema` | `src/models/xamz-target-describe-hsm.ts` |

### listHsms

- **Server**: `defaultAmazonCloudHsmHapgApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listHsms(request: HsmApi.ListHsmsRequestParams, options?: RequestOptions): ApiPromise<undefined, HsmApi.ListHsmsError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#ListHsms`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `HsmApi.ListHsmsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HsmApi.ListHsmsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListHsms` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListHsms` | `xAmzTargetListHsmsSchema` | `src/models/xamz-target-list-hsms.ts` |

### modifyHsm

- **Server**: `defaultAmazonCloudHsmHapgApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `modifyHsm(request: HsmApi.ModifyHsmRequestParams, options?: RequestOptions): ApiPromise<undefined, HsmApi.ModifyHsmError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#ModifyHsm`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `HsmApi.ModifyHsmError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HsmApi.ModifyHsmRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetModifyHsm` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetModifyHsm` | `xAmzTargetModifyHsmSchema` | `src/models/xamz-target-modify-hsm.ts` |

