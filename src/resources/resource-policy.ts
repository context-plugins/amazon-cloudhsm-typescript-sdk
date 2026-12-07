import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudHsmResourcePolicyApiSchema,
  type XAmzTargetAmazonCloudHsmResourcePolicyApi,
} from "../models/xamz-target-amazon-cloud-hsm-resource-policy-api.js";
import {
  xAmzTargetGetResourcePolicySchema,
  type XAmzTargetGetResourcePolicy,
} from "../models/xamz-target-get-resource-policy.js";
import {
  xAmzTargetPutResourcePolicySchema,
  type XAmzTargetPutResourcePolicy,
} from "../models/xamz-target-put-resource-policy.js";
import type { Servers } from "../servers.js";

export class ResourcePolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Resource Policy
   *
   * @remarks
   * Deletes an CloudHSM resource policy. Deleting a resource policy will result in the resource
   * being unshared and removed from any RAM resource shares. Deleting the resource policy attached
   * to a backup will not impact any clusters created from that backup. Cross-account use: No. You
   * cannot perform this operation on an CloudHSM resource in a different Amazon Web Services
   * account.
   *
   * @returns Success
   *
   * @throws {@link ResourcePolicy.DeleteResourcePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteResourcePolicy(
    request: ResourcePolicy.DeleteResourcePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ResourcePolicy.DeleteResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteResourcePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudHsmResourcePolicyApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ResourcePolicy.DeleteResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Get Resource Policy
   *
   * @remarks
   * Retrieves the resource policy document attached to a given resource. Cross-account use: No. You
   * cannot perform this operation on an CloudHSM resource in a different Amazon Web Services
   * account.
   *
   * @returns Success
   *
   * @throws {@link ResourcePolicy.GetResourcePolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResourcePolicy(
    request: ResourcePolicy.GetResourcePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ResourcePolicy.GetResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetResourcePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetResourcePolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ResourcePolicy.GetResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Put Resource Policy
   *
   * @remarks
   * Creates or updates an CloudHSM resource policy. A resource policy helps you to define the IAM
   * entity (for example, an Amazon Web Services account) that can manage your CloudHSM resources.
   * The following resources support CloudHSM resource policies: Backup - The resource policy allows
   * you to describe the backup and restore a cluster from the backup in another Amazon Web Services
   * account. In order to share a backup, it must be in a 'READY' state and you must own it. While
   * you can share a backup using the CloudHSM PutResourcePolicy operation, we recommend using
   * Resource Access Manager (RAM) instead. Using RAM provides multiple benefits as it creates the
   * policy for you, allows multiple resources to be shared at one time, and increases the
   * discoverability of shared resources. If you use PutResourcePolicy and want consumers to be able
   * to describe the backups you share with them, you must promote the backup to a standard RAM
   * Resource Share using the RAM PromoteResourceShareCreatedFromPolicy API operation. For more
   * information, see Working with shared backups in the CloudHSM User Guide Cross-account use: No.
   * You cannot perform this operation on an CloudHSM resource in a different Amazon Web
   *
   * @returns Success
   *
   * @throws {@link ResourcePolicy.PutResourcePolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putResourcePolicy(
    request: ResourcePolicy.PutResourcePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ResourcePolicy.PutResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutResourcePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutResourcePolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ResourcePolicy.PutResourcePolicyError,
      },
      options,
    );
  }
}

export namespace ResourcePolicy {
  export type DeleteResourcePolicyRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudHsmResourcePolicyApi;
  };

  export class DeleteResourcePolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteResourcePolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetResourcePolicyRequestParams = {
    xAmzTarget: XAmzTargetGetResourcePolicy;
  };

  export class GetResourcePolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetResourcePolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutResourcePolicyRequestParams = {
    xAmzTarget: XAmzTargetPutResourcePolicy;
  };

  export class PutResourcePolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutResourcePolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
