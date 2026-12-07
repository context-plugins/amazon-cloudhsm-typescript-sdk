import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InitializeClusterRequest = {
  /**
   * The identifier (ID) of the cluster that you are claiming. To find the cluster ID, use
   * DescribeClusters.
   */
  clusterId: string;
  /**
   * The cluster certificate issued (signed) by your issuing certificate authority (CA). The
   * certificate must be in PEM format and can contain a maximum of 5000 characters.
   */
  signedCert: string;
  /**
   * The issuing certificate of the issuing certificate authority (CA) that issued (signed) the
   * cluster certificate. You must use a self-signed certificate. The certificate used to sign the
   * HSM CSR must be directly available, and thus must be the root certificate. The certificate must
   * be in PEM format and can contain a maximum of 5000 characters.
   */
  trustAnchor: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const initializeClusterRequestSchema: Schema<InitializeClusterRequest> =
  s.object<InitializeClusterRequest>(
    {
      clusterId: s.string(),
      signedCert: s.string(),
      trustAnchor: s.string(),
      _keysMap: {
        clusterId: "ClusterId",
        signedCert: "SignedCert",
        trustAnchor: "TrustAnchor",
      },
    },
    { additionalProperties: s.json() },
  );
