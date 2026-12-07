import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudHsmTagApiSchema,
  type XAmzTargetAmazonCloudHsmTagApi,
} from "../models/xamz-target-amazon-cloud-hsm-tag-api.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import { xAmzTargetListTagsSchema, type XAmzTargetListTags } from "../models/xamz-target-list-tags.js";
import {
  xAmzTargetRemoveTagsFromResourceSchema,
  type XAmzTargetRemoveTagsFromResource,
} from "../models/xamz-target-remove-tags-from-resource.js";
import type { Servers } from "../servers.js";

export class TagApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Tags To Resource
   *
   * @remarks
   * This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic
   * FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For
   * information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User
   * Guide, and the AWS CloudHSM API Reference. Adds or overwrites one or more tags for the
   * specified AWS CloudHSM resource. Each tag consists of a key and a value. Tag keys must be
   * unique to each resource.
   *
   * @returns Success
   *
   * @throws {@link TagApi.AddTagsToResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  addTagsToResource(
    request: TagApi.AddTagsToResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TagApi.AddTagsToResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudHsmHapgApi("/#AddTagsToResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAmazonCloudHsmTagApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TagApi.AddTagsToResourceError,
      },
      options,
    );
  }

  /**
   * List Tags
   *
   * @remarks
   * Gets a list of tags for the specified CloudHSM cluster. This is a paginated operation, which
   * means that each response might contain only a subset of all the tags. When the response
   * contains only a subset of tags, it includes a NextToken value. Use this value in a subsequent
   * ListTags request to get more tags. When you receive a response with no NextToken (or an empty
   * or null value), that means there are no more tags to get. Cross-account use: No. You cannot
   * perform this operation on an CloudHSM resource in a different Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link TagApi.ListTagsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTags(
    request: TagApi.ListTagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TagApi.ListTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TagApi.ListTagsError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic
   * FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For
   * information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User
   * Guide, and the AWS CloudHSM API Reference. Returns a list of all tags for the specified AWS
   * CloudHSM resource.
   *
   * @returns Success
   *
   * @throws {@link TagApi.ListTagsForResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  listTagsForResource(
    request: TagApi.ListTagsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TagApi.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudHsmHapgApi("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TagApi.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * Remove Tags From Resource
   *
   * @remarks
   * This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic
   * FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. For
   * information about the current version of AWS CloudHSM, see AWS CloudHSM, the AWS CloudHSM User
   * Guide, and the AWS CloudHSM API Reference. Removes one or more tags from the specified AWS
   * CloudHSM resource. To remove a tag, specify only the tag key to remove (not the value). To
   * overwrite the value for an existing tag, use AddTagsToResource.
   *
   * @returns Success
   *
   * @throws {@link TagApi.RemoveTagsFromResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  removeTagsFromResource(
    request: TagApi.RemoveTagsFromResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TagApi.RemoveTagsFromResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudHsmHapgApi("/#RemoveTagsFromResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRemoveTagsFromResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TagApi.RemoveTagsFromResourceError,
      },
      options,
    );
  }
}

export namespace TagApi {
  export type AddTagsToResourceRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudHsmTagApi;
  };

  export class AddTagsToResourceError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AddTagsToResourceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsRequestParams = {
    xAmzTarget: XAmzTargetListTags;
  };

  export class ListTagsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequestParams = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RemoveTagsFromResourceRequestParams = {
    xAmzTarget: XAmzTargetRemoveTagsFromResource;
  };

  export class RemoveTagsFromResourceError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RemoveTagsFromResourceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
