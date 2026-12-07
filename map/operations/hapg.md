<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hapg — operations

Accessor: `client.hapg` · Source: `src/resources/hapg.ts` · 5 operations · Request and error types: namespace `Hapg`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudhsm`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createHapg

- **Server**: `defaultAmazonCloudHsmHapgApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createHapg(request: Hapg.CreateHapgRequestParams, options?: RequestOptions): ApiPromise<undefined, Hapg.CreateHapgError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#CreateHapg`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `Hapg.CreateHapgError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hapg.CreateHapgRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudHsmHapgApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudHsmHapgApi` | `xAmzTargetAmazonCloudHsmHapgApiSchema` | `src/models/xamz-target-amazon-cloud-hsm-hapg-api.ts` |

### deleteHapg

- **Server**: `defaultAmazonCloudHsmHapgApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteHapg(request: Hapg.DeleteHapgRequestParams, options?: RequestOptions): ApiPromise<undefined, Hapg.DeleteHapgError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#DeleteHapg`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `Hapg.DeleteHapgError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hapg.DeleteHapgRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteHapg` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteHapg` | `xAmzTargetDeleteHapgSchema` | `src/models/xamz-target-delete-hapg.ts` |

### describeHapg

- **Server**: `defaultAmazonCloudHsmHapgApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeHapg(request: Hapg.DescribeHapgRequestParams, options?: RequestOptions): ApiPromise<undefined, Hapg.DescribeHapgError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#DescribeHapg`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `Hapg.DescribeHapgError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hapg.DescribeHapgRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeHapg` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeHapg` | `xAmzTargetDescribeHapgSchema` | `src/models/xamz-target-describe-hapg.ts` |

### listHapgs

- **Server**: `defaultAmazonCloudHsmHapgApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listHapgs(request: Hapg.ListHapgsRequestParams, options?: RequestOptions): ApiPromise<undefined, Hapg.ListHapgsError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#ListHapgs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `Hapg.ListHapgsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hapg.ListHapgsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListHapgs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListHapgs` | `xAmzTargetListHapgsSchema` | `src/models/xamz-target-list-hapgs.ts` |

### modifyHapg

- **Server**: `defaultAmazonCloudHsmHapgApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `modifyHapg(request: Hapg.ModifyHapgRequestParams, options?: RequestOptions): ApiPromise<undefined, Hapg.ModifyHapgError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#ModifyHapg`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudhsmError` with `kind: "api"`, an instance of `Hapg.ModifyHapgError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hapg.ModifyHapgRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetModifyHapg` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetModifyHapg` | `xAmzTargetModifyHapgSchema` | `src/models/xamz-target-modify-hapg.ts` |

