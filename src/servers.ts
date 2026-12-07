import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultAmazonCloudHsmHapgApi: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://cloudhsmv2.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAmazonCloudHsmHapgApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://cloudhsm.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultAmazonCloudHsmHapgApi: resolveBaseUrl(defaultAmazonCloudHsmHapgApiServer(options)),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultAmazonCloudHsmHapgApi: (subPath) => ({ baseUrl: base.defaultAmazonCloudHsmHapgApi, subPath }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: { region: serverSchemas.default.region.decode(options.serverOptions?.default?.region) },
  };
}

function defaultAmazonCloudHsmHapgApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAmazonCloudHsmHapgApi.baseUrl.decode(
      options.serverOptions?.defaultAmazonCloudHsmHapgApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAmazonCloudHsmHapgApi.region.decode(
        options.serverOptions?.defaultAmazonCloudHsmHapgApi?.region,
      ),
    },
  };
}
