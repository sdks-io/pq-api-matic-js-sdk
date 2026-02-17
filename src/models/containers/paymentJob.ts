/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  isMappedValueValidForSchema,
  lazy,
  oneOf,
  Schema,
} from '../../schema.js';
import {
  GatewayPaymentJob,
  gatewayPaymentJobSchema,
} from '../gatewayPaymentJob.js';
import {
  PortalPaymentJob,
  portalPaymentJobSchema,
} from '../portalPaymentJob.js';

/** This is a container type for one-of types. */
export type PaymentJob = GatewayPaymentJob | PortalPaymentJob;

export const paymentJobSchema: Schema<PaymentJob> = lazy(() =>
  oneOf([gatewayPaymentJobSchema, portalPaymentJobSchema])
);

export namespace PaymentJob {
  /**
   * Validation method to narrow down union type to GatewayPaymentJob type case.
   *
   * This is Gateway Payment Job case.
   */
  export function isGatewayPaymentJob(
    value: unknown
  ): value is GatewayPaymentJob {
    return isMappedValueValidForSchema(value, gatewayPaymentJobSchema);
  }

  /**
   * Validation method to narrow down union type to PortalPaymentJob type case.
   *
   * This is Portal Payment Job case.
   */
  export function isPortalPaymentJob(
    value: unknown
  ): value is PortalPaymentJob {
    return isMappedValueValidForSchema(value, portalPaymentJobSchema);
  }
}
