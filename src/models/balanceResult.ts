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
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { MetadataItems, metadataItemsSchema } from './metadataItems.js';

export interface BalanceResult {
  /** Amount of money in the account */
  amount: number;
  /** [Currency code type](#/rest/models/structures/country) for the object */
  currency: Currencies;
  /** Combination of the amount and currency type */
  formattedAmount: string;
  /** [Token](#/rest/models/structures/token) representing the resource */
  token: string;
  links?: HateoasSelfRef[];
  meta?: MetadataItems;
  [key: string]: unknown;
}

export const balanceResultSchema: Schema<BalanceResult> = lazy(() =>
  expandoObject({
    amount: ['amount', number()],
    currency: ['currency', currenciesSchema],
    formattedAmount: ['formattedAmount', string()],
    token: ['token', string()],
    links: ['links', optional(array(hateoasSelfRefSchema))],
    meta: ['meta', optional(metadataItemsSchema)],
  })
);
