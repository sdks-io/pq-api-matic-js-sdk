/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  array,
  expandoObject,
  lazy,
  number,
  optional,
  Schema,
  string,
} from '../schema.js';
import { Currencies, currenciesSchema } from './currencies.js';
import {
  FeeResponsibilityParties,
  feeResponsibilityPartiesSchema,
} from './feeResponsibilityParties.js';
import {
  FeeResponsibilitySources,
  feeResponsibilitySourcesSchema,
} from './feeResponsibilitySources.js';
import {
  ReceiptDescriptions,
  receiptDescriptionsSchema,
} from './receiptDescriptions.js';

export interface FeeDistribution {
  /** Allocated money to be sent in the transaction. */
  amount?: number;
  /** [Currency code type](#/rest/models/structures/country) for the object */
  currency?: Currencies;
  description?: ReceiptDescriptions[];
  /** Combination of the amount and currency type */
  formattedAmount?: string;
  /** Fee percentage that the responsible account pays */
  percentage?: number;
  /** Fee responsibility types */
  responsibility?: FeeResponsibilityParties;
  /** Fee responsibility source types */
  responsibilitySource?: FeeResponsibilitySources;
  /** Unique identifier representing the [source of funds](#/rest/models/structures/source-token) */
  sourceToken?: string;
  [key: string]: unknown;
}

export const feeDistributionSchema: Schema<FeeDistribution> = lazy(() =>
  expandoObject({
    amount: ['amount', optional(number())],
    currency: ['currency', optional(currenciesSchema)],
    description: ['description', optional(array(receiptDescriptionsSchema))],
    formattedAmount: ['formattedAmount', optional(string())],
    percentage: ['percentage', optional(number())],
    responsibility: [
      'responsibility',
      optional(feeResponsibilityPartiesSchema),
    ],
    responsibilitySource: [
      'responsibilitySource',
      optional(feeResponsibilitySourcesSchema),
    ],
    sourceToken: ['sourceToken', optional(string())],
  })
);
