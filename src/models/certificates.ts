import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Certificates = {
  /**
   * The cluster's certificate signing request (CSR). The CSR exists only when the cluster's state
   * is UNINITIALIZED.
   */
  clusterCsr?: string;
  /** The HSM certificate issued (signed) by the HSM hardware. */
  hsmCertificate?: string;
  /** The HSM hardware certificate issued (signed) by CloudHSM. */
  awsHardwareCertificate?: string;
  /** The HSM hardware certificate issued (signed) by the hardware manufacturer. */
  manufacturerHardwareCertificate?: string;
  /**
   * The cluster certificate issued (signed) by the issuing certificate authority (CA) of the
   * cluster's owner.
   */
  clusterCertificate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificatesSchema: Schema<Certificates> = s.object<Certificates>(
  {
    clusterCsr: s.optional(s.string()),
    hsmCertificate: s.optional(s.string()),
    awsHardwareCertificate: s.optional(s.string()),
    manufacturerHardwareCertificate: s.optional(s.string()),
    clusterCertificate: s.optional(s.string()),
    _keysMap: {
      clusterCsr: "ClusterCsr",
      hsmCertificate: "HsmCertificate",
      awsHardwareCertificate: "AwsHardwareCertificate",
      manufacturerHardwareCertificate: "ManufacturerHardwareCertificate",
      clusterCertificate: "ClusterCertificate",
    },
  },
  { additionalProperties: s.json() },
);
