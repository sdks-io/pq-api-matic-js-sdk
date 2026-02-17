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
  GatewayPaymentQuote,
  gatewayPaymentQuoteSchema,
} from '../gatewayPaymentQuote.js';
import {
  PortalPaymentQuote,
  portalPaymentQuoteSchema,
} from '../portalPaymentQuote.js';

/** This is a container type for one-of types. */
export type PaymentQuote = GatewayPaymentQuote | PortalPaymentQuote;

export const paymentQuoteSchema: Schema<PaymentQuote> = lazy(() =>
  oneOf([gatewayPaymentQuoteSchema, portalPaymentQuoteSchema])
);

export namespace PaymentQuote {
  /**
   * Validation method to narrow down union type to GatewayPaymentQuote type case.
   *
   * This is Gateway Payment Quote case.
   */
  export function isGatewayPaymentQuote(
    value: unknown
  ): value is GatewayPaymentQuote {
    return isMappedValueValidForSchema(value, gatewayPaymentQuoteSchema);
  }

  /**
   * Validation method to narrow down union type to PortalPaymentQuote type case.
   *
   * This is PortalPaymentQuote case.
   */
  export function isPortalPaymentQuote(
    value: unknown
  ): value is PortalPaymentQuote {
    return isMappedValueValidForSchema(value, portalPaymentQuoteSchema);
  }
}
