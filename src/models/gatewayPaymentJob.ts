/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  array,
  expandoObject,
  lazy,
  optional,
  Schema,
  string,
} from '../schema.js';
import {
  GatewayPaymentJobQuote,
  gatewayPaymentJobQuoteSchema,
} from './gatewayPaymentJobQuote.js';

/** TODO1 */
export interface GatewayPaymentJob {
  /** [Transfer](#/rest/models/structures/not-before-or-after) is scheduled and will not process before this time. */
  notBefore?: string;
  /** [Transfer](#/rest/models/structures/not-before-or-after) expires if not completed prior to this time. */
  notAfter?: string;
  items?: GatewayPaymentJobQuote[];
  [key: string]: unknown;
}

export const gatewayPaymentJobSchema: Schema<GatewayPaymentJob> = lazy(() =>
  expandoObject({
    notBefore: ['notBefore', optional(string())],
    notAfter: ['notAfter', optional(string())],
    items: ['items', optional(array(gatewayPaymentJobQuoteSchema))],
  })
);
