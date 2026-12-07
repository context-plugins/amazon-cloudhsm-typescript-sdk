import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { BackupApi } from "./resources/backup-api.js";
import { ClusterApi } from "./resources/cluster-api.js";
import { Hapg } from "./resources/hapg.js";
import { HsmApi } from "./resources/hsm-api.js";
import { LunaClient } from "./resources/luna-client.js";
import { Operations } from "./resources/operations.js";
import { ResourcePolicy } from "./resources/resource-policy.js";
import { TagApi } from "./resources/tag-api.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon CloudHSM. 3 operation(s).
 */
export class AmazonCloudhsmClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #backupApi?: BackupApi;
  #clusterApi?: ClusterApi;
  #hapg?: Hapg;
  #hsmApi?: HsmApi;
  #lunaClient?: LunaClient;
  #operations?: Operations;
  #resourcePolicy?: ResourcePolicy;
  #tagApi?: TagApi;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_CLOUDHSM_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonCloudhsmClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get backupApi(): BackupApi {
    return (this.#backupApi ??= new BackupApi(this.#rawClient, this.#servers, this.#auth));
  }

  get clusterApi(): ClusterApi {
    return (this.#clusterApi ??= new ClusterApi(this.#rawClient, this.#servers, this.#auth));
  }

  get hapg(): Hapg {
    return (this.#hapg ??= new Hapg(this.#rawClient, this.#servers, this.#auth));
  }

  get hsmApi(): HsmApi {
    return (this.#hsmApi ??= new HsmApi(this.#rawClient, this.#servers, this.#auth));
  }

  get lunaClient(): LunaClient {
    return (this.#lunaClient ??= new LunaClient(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get resourcePolicy(): ResourcePolicy {
    return (this.#resourcePolicy ??= new ResourcePolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get tagApi(): TagApi {
    return (this.#tagApi ??= new TagApi(this.#rawClient, this.#servers, this.#auth));
  }
}
