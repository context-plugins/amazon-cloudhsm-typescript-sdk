import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDescribeBackupsSchema,
  type XAmzTargetDescribeBackups,
} from "../models/xamz-target-describe-backups.js";
import {
  xAmzTargetRestoreBackupSchema,
  type XAmzTargetRestoreBackup,
} from "../models/xamz-target-restore-backup.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class BackupApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Backup
   *
   * @remarks
   * Deletes a specified CloudHSM backup. A backup can be restored up to 7 days after the
   * DeleteBackup request is made. For more information on restoring a backup, see RestoreBackup.
   * Cross-account use: No. You cannot perform this operation on an CloudHSM backup in a different
   * Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link BackupApi.DeleteBackupError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteBackup(
    request: BackupApi.DeleteBackupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BackupApi.DeleteBackupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteBackup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BackupApi.DeleteBackupError,
      },
      options,
    );
  }

  /**
   * Describe Backups
   *
   * @remarks
   * Gets information about backups of CloudHSM clusters. Lists either the backups you own or the
   * backups shared with you when the Shared parameter is true. This is a paginated operation, which
   * means that each response might contain only a subset of all the backups. When the response
   * contains only a subset of backups, it includes a NextToken value. Use this value in a
   * subsequent DescribeBackups request to get more backups. When you receive a response with no
   * NextToken (or an empty or null value), that means there are no more backups to get.
   * Cross-account use: Yes. Customers can describe backups in other Amazon Web Services accounts
   * that are shared with them.
   *
   * @returns Success
   *
   * @throws {@link BackupApi.DescribeBackupsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeBackups(
    request: BackupApi.DescribeBackupsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BackupApi.DescribeBackupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeBackups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeBackupsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BackupApi.DescribeBackupsError,
      },
      options,
    );
  }

  /**
   * Restore Backup
   *
   * @remarks
   * Restores a specified CloudHSM backup that is in the PENDING_DELETION state. For more
   * information on deleting a backup, see DeleteBackup. Cross-account use: No. You cannot perform
   * this operation on an CloudHSM backup in a different Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link BackupApi.RestoreBackupError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudhsmError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  restoreBackup(
    request: BackupApi.RestoreBackupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BackupApi.RestoreBackupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RestoreBackup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRestoreBackupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BackupApi.RestoreBackupError,
      },
      options,
    );
  }
}

export namespace BackupApi {
  export type DeleteBackupRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class DeleteBackupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBackupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeBackupsRequestParams = {
    xAmzTarget: XAmzTargetDescribeBackups;
  };

  export class DescribeBackupsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeBackupsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RestoreBackupRequestParams = {
    xAmzTarget: XAmzTargetRestoreBackup;
  };

  export class RestoreBackupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RestoreBackupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
