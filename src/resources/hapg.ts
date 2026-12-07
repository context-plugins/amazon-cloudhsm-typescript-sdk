import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudHsmHapgApiSchema,
  type XAmzTargetAmazonCloudHsmHapgApi,
} from "../models/xamz-target-amazon-cloud-hsm-hapg-api.js";
import { xAmzTargetDeleteHapgSchema, type XAmzTargetDeleteHapg } from "../models/xamz-target-delete-hapg.js";
import {
  xAmzTargetDescribeHapgSchema,
  type XAmzTargetDescribeHapg,
} from "../models/xamz-target-describe-hapg.js";
import { xAmzTargetListHapgsSchema, type XAmzTargetListHapgs } from "../models/xamz-target-list-hapgs.js";
import { xAmzTargetModifyHapgSchema, type XAmzTargetModifyHapg } from "../models/xamz-target-modify-hapg.js";
import type { Servers } from "../servers.js";

export class Hapg {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Hapg
   *
   * @remarks
   * This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic
   * FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For
   * information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User
   * Guide, and the AWS CloudHSM API Reference. Creates a high-availability partition group. A
   * high-availability partition group is a group of partitions that spans multiple physical HSMs.
   *
   * @returns Success
   *
   * @throws {@link Hapg.CreateHapgError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  createHapg(
    request: Hapg.CreateHapgRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Hapg.CreateHapgError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudHsmHapgApi("/#CreateHapg"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAmazonCloudHsmHapgApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Hapg.CreateHapgError,
      },
      options,
    );
  }

  /**
   * Delete Hapg
   *
   * @remarks
   * This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic
   * FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For
   * information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User
   * Guide, and the AWS CloudHSM API Reference. Deletes a high-availability partition group.
   *
   * @returns Success
   *
   * @throws {@link Hapg.DeleteHapgError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  deleteHapg(
    request: Hapg.DeleteHapgRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Hapg.DeleteHapgError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudHsmHapgApi("/#DeleteHapg"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteHapgSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Hapg.DeleteHapgError,
      },
      options,
    );
  }

  /**
   * Describe Hapg
   *
   * @remarks
   * This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic
   * FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For
   * information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User
   * Guide, and the AWS CloudHSM API Reference. Retrieves information about a high-availability
   * partition group.
   *
   * @returns Success
   *
   * @throws {@link Hapg.DescribeHapgError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  describeHapg(
    request: Hapg.DescribeHapgRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Hapg.DescribeHapgError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudHsmHapgApi("/#DescribeHapg"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeHapgSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Hapg.DescribeHapgError,
      },
      options,
    );
  }

  /**
   * List Hapgs
   *
   * @remarks
   * This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic
   * FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For
   * information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User
   * Guide, and the AWS CloudHSM API Reference. Lists the high-availability partition groups for the
   * account. This operation supports pagination with the use of the NextToken member. If more
   * results are available, the NextToken member of the response contains a token that you pass in
   * the next call to ListHapgs to retrieve the next set of items.
   *
   * @returns Success
   *
   * @throws {@link Hapg.ListHapgsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  listHapgs(
    request: Hapg.ListHapgsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Hapg.ListHapgsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudHsmHapgApi("/#ListHapgs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListHapgsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Hapg.ListHapgsError,
      },
      options,
    );
  }

  /**
   * Modify Hapg
   *
   * @remarks
   * This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic
   * FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For
   * information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User
   * Guide, and the AWS CloudHSM API Reference. Modifies an existing high-availability partition
   * group.
   *
   * @returns Success
   *
   * @throws {@link Hapg.ModifyHapgError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  modifyHapg(
    request: Hapg.ModifyHapgRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Hapg.ModifyHapgError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudHsmHapgApi("/#ModifyHapg"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetModifyHapgSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Hapg.ModifyHapgError,
      },
      options,
    );
  }
}

export namespace Hapg {
  export type CreateHapgRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudHsmHapgApi;
  };

  export class CreateHapgError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateHapgError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteHapgRequestParams = {
    xAmzTarget: XAmzTargetDeleteHapg;
  };

  export class DeleteHapgError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteHapgError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeHapgRequestParams = {
    xAmzTarget: XAmzTargetDescribeHapg;
  };

  export class DescribeHapgError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeHapgError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListHapgsRequestParams = {
    xAmzTarget: XAmzTargetListHapgs;
  };

  export class ListHapgsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListHapgsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyHapgRequestParams = {
    xAmzTarget: XAmzTargetModifyHapg;
  };

  export class ModifyHapgError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyHapgError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
