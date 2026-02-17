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
  PortalPaymentJobQuote,
  portalPaymentJobQuoteSchema,
} from './portalPaymentJobQuote.js';

/** TODO */
export interface PortalPaymentJob {
  /** [Transfer](#/rest/models/structures/not-before-or-after) is scheduled and will not process before this time. */
  notBefore?: string;
  /** [Transfer](#/rest/models/structures/not-before-or-after) expires if not completed prior to this time. */
  notAfter?: string;
  items?: PortalPaymentJobQuote[];
  [key: string]: unknown;
}

export const portalPaymentJobSchema: Schema<PortalPaymentJob> = lazy(() =>
  expandoObject({
    notBefore: ['notBefore', optional(string())],
    notAfter: ['notAfter', optional(string())],
    items: ['items', optional(array(portalPaymentJobQuoteSchema))],
  })
);
