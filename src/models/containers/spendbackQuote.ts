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
  GatewaySpendbackQuote,
  gatewaySpendbackQuoteSchema,
} from '../gatewaySpendbackQuote.js';
import {
  PortalSpendbackQuote,
  portalSpendbackQuoteSchema,
} from '../portalSpendbackQuote.js';

/** This is a container type for one-of types. */
export type SpendbackQuote = GatewaySpendbackQuote | PortalSpendbackQuote;

export const spendbackQuoteSchema: Schema<SpendbackQuote> = lazy(() =>
  oneOf([gatewaySpendbackQuoteSchema, portalSpendbackQuoteSchema])
);

export namespace SpendbackQuote {
  /**
   * Validation method to narrow down union type to GatewaySpendbackQuote type case.
   *
   * This is GatewaySpendbackQuote case.
   */
  export function isGatewaySpendbackQuote(
    value: unknown
  ): value is GatewaySpendbackQuote {
    return isMappedValueValidForSchema(value, gatewaySpendbackQuoteSchema);
  }

  /**
   * Validation method to narrow down union type to PortalSpendbackQuote type case.
   *
   * This is PortalSpendbackQuote case.
   */
  export function isPortalSpendbackQuote(
    value: unknown
  ): value is PortalSpendbackQuote {
    return isMappedValueValidForSchema(value, portalSpendbackQuoteSchema);
  }
}
