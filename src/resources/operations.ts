import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudHsmOperationsApiSchema,
  type XAmzTargetAmazonCloudHsmOperationsApi,
} from "../models/xamz-target-amazon-cloud-hsm-operations-api.js";
import { xAmzTargetGetConfigSchema, type XAmzTargetGetConfig } from "../models/xamz-target-get-config.js";
import {
  xAmzTargetInitializeClusterSchema,
  type XAmzTargetInitializeCluster,
} from "../models/xamz-target-initialize-cluster.js";
import {
  xAmzTargetListAvailableZonesSchema,
  type XAmzTargetListAvailableZones,
} from "../models/xamz-target-list-available-zones.js";
import {
  xAmzTargetModifyBackupAttributesSchema,
  type XAmzTargetModifyBackupAttributes,
} from "../models/xamz-target-modify-backup-attributes.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Copy Backup To Region
   *
   * @remarks
   * Copy an CloudHSM cluster backup to a different region. Cross-account use: No. You cannot
   * perform this operation on an CloudHSM backup in a different Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link Operations.CopyBackupToRegionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  copyBackupToRegion(
    request: Operations.CopyBackupToRegionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CopyBackupToRegionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CopyBackupToRegion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudHsmOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CopyBackupToRegionError,
      },
      options,
    );
  }

  /**
   * Get Config
   *
   * @remarks
   * This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic
   * FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For
   * information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User
   * Guide, and the AWS CloudHSM API Reference. Gets the configuration files necessary to connect to
   * all high availability partition groups the client is associated with.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetConfigError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  getConfig(
    request: Operations.GetConfigRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudHsmHapgApi("/#GetConfig"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetConfigSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetConfigError,
      },
      options,
    );
  }

  /**
   * Initialize Cluster
   *
   * @remarks
   * Claims an CloudHSM cluster by submitting the cluster certificate issued by your issuing
   * certificate authority (CA) and the CA's root certificate. Before you can claim a cluster, you
   * must sign the cluster's certificate signing request (CSR) with your issuing CA. To get the
   * cluster's CSR, use DescribeClusters. Cross-account use: No. You cannot perform this operation
   * on an CloudHSM cluster in a different Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link Operations.InitializeClusterError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  initializeCluster(
    request: Operations.InitializeClusterRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.InitializeClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#InitializeCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetInitializeClusterSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.InitializeClusterError,
      },
      options,
    );
  }

  /**
   * List Available Zones
   *
   * @remarks
   * This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic
   * FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For
   * information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User
   * Guide, and the AWS CloudHSM API Reference. Lists the Availability Zones that have available AWS
   * CloudHSM capacity.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAvailableZonesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  listAvailableZones(
    request: Operations.ListAvailableZonesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListAvailableZonesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudHsmHapgApi("/#ListAvailableZones"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListAvailableZonesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListAvailableZonesError,
      },
      options,
    );
  }

  /**
   * Modify Backup Attributes
   *
   * @remarks
   * Modifies attributes for CloudHSM backup. Cross-account use: No. You cannot perform this
   * operation on an CloudHSM backup in a different Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link Operations.ModifyBackupAttributesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyBackupAttributes(
    request: Operations.ModifyBackupAttributesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ModifyBackupAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ModifyBackupAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetModifyBackupAttributesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ModifyBackupAttributesError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Adds or overwrites one or more tags for the specified CloudHSM cluster. Cross-account use: No.
   * You cannot perform this operation on an CloudHSM resource in a different Amazon Web Services
   * account.
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResource(
    request: Operations.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes the specified tag or tags from the specified CloudHSM cluster. Cross-account use: No.
   * You cannot perform this operation on an CloudHSM resource in a different Amazon Web Services
   * account.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResource(
    request: Operations.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UntagResourceError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type CopyBackupToRegionRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudHsmOperationsApi;
  };

  export class CopyBackupToRegionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CopyBackupToRegionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetConfigRequestParams = {
    xAmzTarget: XAmzTargetGetConfig;
  };

  export class GetConfigError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetConfigError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type InitializeClusterRequestParams = {
    xAmzTarget: XAmzTargetInitializeCluster;
  };

  export class InitializeClusterError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<InitializeClusterError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListAvailableZonesRequest = {
    xAmzTarget: XAmzTargetListAvailableZones;
  };

  export class ListAvailableZonesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListAvailableZonesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyBackupAttributesRequestParams = {
    xAmzTarget: XAmzTargetModifyBackupAttributes;
  };

  export class ModifyBackupAttributesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyBackupAttributesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequestParams = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
