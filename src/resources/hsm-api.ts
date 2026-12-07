import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudHsmHsmApiSchema,
  type XAmzTargetAmazonCloudHsmHsmApi,
} from "../models/xamz-target-amazon-cloud-hsm-hsm-api.js";
import { xAmzTargetDeleteHsmSchema, type XAmzTargetDeleteHsm } from "../models/xamz-target-delete-hsm.js";
import {
  xAmzTargetDescribeHsmSchema,
  type XAmzTargetDescribeHsm,
} from "../models/xamz-target-describe-hsm.js";
import { xAmzTargetListHsmsSchema, type XAmzTargetListHsms } from "../models/xamz-target-list-hsms.js";
import { xAmzTargetModifyHsmSchema, type XAmzTargetModifyHsm } from "../models/xamz-target-modify-hsm.js";
import type { Servers } from "../servers.js";

export class HsmApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Hsm
   *
   * @remarks
   * This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic
   * FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For
   * information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User
   * Guide, and the AWS CloudHSM API Reference. Creates an uninitialized HSM instance. There is an
   * upfront fee charged for each HSM instance that you create with the CreateHsm operation. If you
   * accidentally provision an HSM and want to request a refund, delete the instance using the
   * DeleteHsm operation, go to the AWS Support Center, create a new case, and select Account and
   * Billing Support. It can take up to 20 minutes to create and provision an HSM. You can monitor
   * the status of the HSM with the DescribeHsm operation. The HSM is ready to be initialized when
   * the status changes to RUNNING.
   *
   * @returns Success
   *
   * @throws {@link HsmApi.CreateHsmError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  createHsm(
    request: HsmApi.CreateHsmRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, HsmApi.CreateHsmError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudHsmHapgApi("/#CreateHsm"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAmazonCloudHsmHsmApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: HsmApi.CreateHsmError,
      },
      options,
    );
  }

  /**
   * Delete Hsm
   *
   * @remarks
   * This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic
   * FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For
   * information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User
   * Guide, and the AWS CloudHSM API Reference. Deletes an HSM. After completion, this operation
   * cannot be undone and your key material cannot be recovered.
   *
   * @returns Success
   *
   * @throws {@link HsmApi.DeleteHsmError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  deleteHsm(
    request: HsmApi.DeleteHsmRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, HsmApi.DeleteHsmError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudHsmHapgApi("/#DeleteHsm"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteHsmSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: HsmApi.DeleteHsmError,
      },
      options,
    );
  }

  /**
   * Describe Hsm
   *
   * @remarks
   * This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic
   * FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For
   * information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User
   * Guide, and the AWS CloudHSM API Reference. Retrieves information about an HSM. You can identify
   * the HSM by its ARN or its serial number.
   *
   * @returns Success
   *
   * @throws {@link HsmApi.DescribeHsmError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  describeHsm(
    request: HsmApi.DescribeHsmRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, HsmApi.DescribeHsmError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudHsmHapgApi("/#DescribeHsm"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeHsmSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: HsmApi.DescribeHsmError,
      },
      options,
    );
  }

  /**
   * List Hsms
   *
   * @remarks
   * This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic
   * FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For
   * information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User
   * Guide, and the AWS CloudHSM API Reference. Retrieves the identifiers of all of the HSMs
   * provisioned for the current customer. This operation supports pagination with the use of the
   * NextToken member. If more results are available, the NextToken member of the response contains
   * a token that you pass in the next call to ListHsms to retrieve the next set of items.
   *
   * @returns Success
   *
   * @throws {@link HsmApi.ListHsmsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  listHsms(
    request: HsmApi.ListHsmsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, HsmApi.ListHsmsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudHsmHapgApi("/#ListHsms"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListHsmsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: HsmApi.ListHsmsError,
      },
      options,
    );
  }

  /**
   * Modify Hsm
   *
   * @remarks
   * This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic
   * FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For
   * information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User
   * Guide, and the AWS CloudHSM API Reference. Modifies an HSM. This operation can result in the
   * HSM being offline for up to 15 minutes while the AWS CloudHSM service is reconfigured. If you
   * are modifying a production HSM, you should ensure that your AWS CloudHSM service is configured
   * for high availability, and consider executing this operation during a maintenance window.
   *
   * @returns Success
   *
   * @throws {@link HsmApi.ModifyHsmError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  modifyHsm(
    request: HsmApi.ModifyHsmRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, HsmApi.ModifyHsmError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudHsmHapgApi("/#ModifyHsm"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetModifyHsmSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: HsmApi.ModifyHsmError,
      },
      options,
    );
  }
}

export namespace HsmApi {
  export type CreateHsmRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudHsmHsmApi;
  };

  export class CreateHsmError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateHsmError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteHsmRequestParams = {
    xAmzTarget: XAmzTargetDeleteHsm;
  };

  export class DeleteHsmError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteHsmError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeHsmRequestParams = {
    xAmzTarget: XAmzTargetDescribeHsm;
  };

  export class DescribeHsmError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeHsmError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListHsmsRequestParams = {
    xAmzTarget: XAmzTargetListHsms;
  };

  export class ListHsmsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListHsmsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyHsmRequestParams = {
    xAmzTarget: XAmzTargetModifyHsm;
  };

  export class ModifyHsmError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyHsmError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
