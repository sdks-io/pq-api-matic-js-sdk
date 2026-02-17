/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { expandoObject, number, optional, Schema, string } from '../schema.js';
import { Currencies, currenciesSchema } from './currencies.js';

/** Exchange rate */
export interface FxRate {
  /** Allocated money to be sent in the transaction. */
  destinationAmount?: number;
  /** [Currency code type](#/rest/models/structures/country) for the object */
  destinationCurrency?: Currencies;
  /** Combination of the amount and currency type */
  destinationFormattedAmount?: string;
  /** Exchange [rate](#/rest/models/structures/rate) */
  rate?: number;
  /** Allocated money to be sent in the transaction. */
  sourceAmount?: number;
  /** [Currency code type](#/rest/models/structures/country) for the object */
  sourceCurrency?: Currencies;
  /** Combination of the amount and currency type */
  sourceFormattedAmount?: string;
  [key: string]: unknown;
}

export const fxRateSchema: Schema<FxRate> = expandoObject({
  destinationAmount: ['destinationAmount', optional(number())],
  destinationCurrency: ['destinationCurrency', optional(currenciesSchema)],
  destinationFormattedAmount: [
    'destinationFormattedAmount',
    optional(string()),
  ],
  rate: ['rate', optional(number())],
  sourceAmount: ['sourceAmount', optional(number())],
  sourceCurrency: ['sourceCurrency', optional(currenciesSchema)],
  sourceFormattedAmount: ['sourceFormattedAmount', optional(string())],
});
