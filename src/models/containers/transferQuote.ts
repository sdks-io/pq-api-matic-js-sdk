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
  GatewayTransferQuote,
  gatewayTransferQuoteSchema,
} from '../gatewayTransferQuote.js';
import {
  PortalTransferQuote,
  portalTransferQuoteSchema,
} from '../portalTransferQuote.js';

/** This is a container type for one-of types. */
export type TransferQuote = GatewayTransferQuote | PortalTransferQuote;

export const transferQuoteSchema: Schema<TransferQuote> = lazy(() =>
  oneOf([gatewayTransferQuoteSchema, portalTransferQuoteSchema])
);

export namespace TransferQuote {
  /**
   * Validation method to narrow down union type to GatewayTransferQuote type case.
   *
   * This is GatewayTransferQuote case.
   */
  export function isGatewayTransferQuote(
    value: unknown
  ): value is GatewayTransferQuote {
    return isMappedValueValidForSchema(value, gatewayTransferQuoteSchema);
  }

  /**
   * Validation method to narrow down union type to PortalTransferQuote type case.
   *
   * This is PortalTransferQuote case.
   */
  export function isPortalTransferQuote(
    value: unknown
  ): value is PortalTransferQuote {
    return isMappedValueValidForSchema(value, portalTransferQuoteSchema);
  }
}
