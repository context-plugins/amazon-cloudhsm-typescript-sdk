import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudHsmClusterApiSchema,
  type XAmzTargetAmazonCloudHsmClusterApi,
} from "../models/xamz-target-amazon-cloud-hsm-cluster-api.js";
import {
  xAmzTargetDeleteClusterSchema,
  type XAmzTargetDeleteCluster,
} from "../models/xamz-target-delete-cluster.js";
import {
  xAmzTargetDescribeClustersSchema,
  type XAmzTargetDescribeClusters,
} from "../models/xamz-target-describe-clusters.js";
import {
  xAmzTargetModifyClusterSchema,
  type XAmzTargetModifyCluster,
} from "../models/xamz-target-modify-cluster.js";
import type { Servers } from "../servers.js";

export class ClusterApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Cluster
   *
   * @remarks
   * Creates a new CloudHSM cluster. Cross-account use: Yes. To perform this operation with an
   * CloudHSM backup in a different AWS account, specify the full backup ARN in the value of the
   * SourceBackupId parameter.
   *
   * @returns Success
   *
   * @throws {@link ClusterApi.CreateClusterError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCluster(
    request: ClusterApi.CreateClusterRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ClusterApi.CreateClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudHsmClusterApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ClusterApi.CreateClusterError,
      },
      options,
    );
  }

  /**
   * Delete Cluster
   *
   * @remarks
   * Deletes the specified CloudHSM cluster. Before you can delete a cluster, you must delete all
   * HSMs in the cluster. To see if the cluster contains any HSMs, use DescribeClusters. To delete
   * an HSM, use DeleteHsm. Cross-account use: No. You cannot perform this operation on an CloudHSM
   * cluster in a different Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link ClusterApi.DeleteClusterError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCluster(
    request: ClusterApi.DeleteClusterRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ClusterApi.DeleteClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteClusterSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ClusterApi.DeleteClusterError,
      },
      options,
    );
  }

  /**
   * Describe Clusters
   *
   * @remarks
   * Gets information about CloudHSM clusters. This is a paginated operation, which means that each
   * response might contain only a subset of all the clusters. When the response contains only a
   * subset of clusters, it includes a NextToken value. Use this value in a subsequent
   * DescribeClusters request to get more clusters. When you receive a response with no NextToken
   * (or an empty or null value), that means there are no more clusters to get. Cross-account use:
   * No. You cannot perform this operation on CloudHSM clusters in a different Amazon Web Services
   * account.
   *
   * @returns Success
   *
   * @throws {@link ClusterApi.DescribeClustersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeClusters(
    request: ClusterApi.DescribeClustersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ClusterApi.DescribeClustersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeClusters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeClustersSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ClusterApi.DescribeClustersError,
      },
      options,
    );
  }

  /**
   * Modify Cluster
   *
   * @remarks
   * Modifies CloudHSM cluster. Cross-account use: No. You cannot perform this operation on an
   * CloudHSM cluster in a different Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link ClusterApi.ModifyClusterError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyCluster(
    request: ClusterApi.ModifyClusterRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ClusterApi.ModifyClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ModifyCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetModifyClusterSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ClusterApi.ModifyClusterError,
      },
      options,
    );
  }
}

export namespace ClusterApi {
  export type CreateClusterRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudHsmClusterApi;
  };

  export class CreateClusterError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateClusterError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteClusterRequestParams = {
    xAmzTarget: XAmzTargetDeleteCluster;
  };

  export class DeleteClusterError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteClusterError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeClustersRequestParams = {
    xAmzTarget: XAmzTargetDescribeClusters;
  };

  export class DescribeClustersError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeClustersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ModifyClusterRequestParams = {
    xAmzTarget: XAmzTargetModifyCluster;
  };

  export class ModifyClusterError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyClusterError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
