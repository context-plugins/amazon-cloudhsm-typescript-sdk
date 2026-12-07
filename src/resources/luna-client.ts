import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudHsmLunaClientApiSchema,
  type XAmzTargetAmazonCloudHsmLunaClientApi,
} from "../models/xamz-target-amazon-cloud-hsm-luna-client-api.js";
import {
  xAmzTargetDeleteLunaClientSchema,
  type XAmzTargetDeleteLunaClient,
} from "../models/xamz-target-delete-luna-client.js";
import {
  xAmzTargetDescribeLunaClientSchema,
  type XAmzTargetDescribeLunaClient,
} from "../models/xamz-target-describe-luna-client.js";
import {
  xAmzTargetListLunaClientsSchema,
  type XAmzTargetListLunaClients,
} from "../models/xamz-target-list-luna-clients.js";
import {
  xAmzTargetModifyLunaClientSchema,
  type XAmzTargetModifyLunaClient,
} from "../models/xamz-target-modify-luna-client.js";
import type { Servers } from "../servers.js";

export class LunaClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Luna Client
   *
   * @remarks
   * This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic
   * FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For
   * information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User
   * Guide, and the AWS CloudHSM API Reference. Creates an HSM client.
   *
   * @returns Success
   *
   * @throws {@link LunaClient.CreateLunaClientError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  createLunaClient(
    request: LunaClient.CreateLunaClientRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LunaClient.CreateLunaClientError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudHsmHapgApi("/#CreateLunaClient"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudHsmLunaClientApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LunaClient.CreateLunaClientError,
      },
      options,
    );
  }

  /**
   * Delete Luna Client
   *
   * @remarks
   * This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic
   * FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For
   * information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User
   * Guide, and the AWS CloudHSM API Reference. Deletes a client.
   *
   * @returns Success
   *
   * @throws {@link LunaClient.DeleteLunaClientError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  deleteLunaClient(
    request: LunaClient.DeleteLunaClientRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LunaClient.DeleteLunaClientError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudHsmHapgApi("/#DeleteLunaClient"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteLunaClientSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LunaClient.DeleteLunaClientError,
      },
      options,
    );
  }

  /**
   * Describe Luna Client
   *
   * @remarks
   * This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic
   * FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For
   * information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User
   * Guide, and the AWS CloudHSM API Reference. Retrieves information about an HSM client.
   *
   * @returns Success
   *
   * @throws {@link LunaClient.DescribeLunaClientError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  describeLunaClient(
    request: LunaClient.DescribeLunaClientRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LunaClient.DescribeLunaClientError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudHsmHapgApi("/#DescribeLunaClient"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeLunaClientSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LunaClient.DescribeLunaClientError,
      },
      options,
    );
  }

  /**
   * List Luna Clients
   *
   * @remarks
   * This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic
   * FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For
   * information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User
   * Guide, and the AWS CloudHSM API Reference. Lists all of the clients. This operation supports
   * pagination with the use of the NextToken member. If more results are available, the NextToken
   * member of the response contains a token that you pass in the next call to ListLunaClients to
   * retrieve the next set of items.
   *
   * @returns Success
   *
   * @throws {@link LunaClient.ListLunaClientsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  listLunaClients(
    request: LunaClient.ListLunaClientsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LunaClient.ListLunaClientsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudHsmHapgApi("/#ListLunaClients"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListLunaClientsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LunaClient.ListLunaClientsError,
      },
      options,
    );
  }

  /**
   * Modify Luna Client
   *
   * @remarks
   * This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic
   * FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For
   * information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User
   * Guide, and the AWS CloudHSM API Reference. Modifies the certificate used by the client. This
   * action can potentially start a workflow to install the new certificate on the client's HSMs.
   *
   * @returns Success
   *
   * @throws {@link LunaClient.ModifyLunaClientError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  modifyLunaClient(
    request: LunaClient.ModifyLunaClientRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LunaClient.ModifyLunaClientError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudHsmHapgApi("/#ModifyLunaClient"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetModifyLunaClientSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LunaClient.ModifyLunaClientError,
      },
      options,
    );
  }
}

export namespace LunaClient {
  export type CreateLunaClientRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudHsmLunaClientApi;
  };

  export class CreateLunaClientError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateLunaClientError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteLunaClientRequestParams = {
    xAmzTarget: XAmzTargetDeleteLunaClient;
  };

  export class DeleteLunaClientError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLunaClientError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeLunaClientRequestParams = {
    xAmzTarget: XAmzTargetDescribeLunaClient;
  };

  export class DescribeLunaClientError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeLunaClientError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListLunaClientsRequestParams = {
    xAmzTarget: XAmzTargetListLunaClients;
  };

  export class ListLunaClientsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListLunaClientsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyLunaClientRequestParams = {
    xAmzTarget: XAmzTargetModifyLunaClient;
  };

  export class ModifyLunaClientError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyLunaClientError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
