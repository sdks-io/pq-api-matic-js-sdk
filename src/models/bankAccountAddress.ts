/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { expandoObject, optional, Schema, string } from '../schema.js';
import { Countries, countriesSchema } from './countries.js';

export interface BankAccountAddress {
  /** Address Line 1 */
  address1: string;
  address2?: string;
  address3?: string;
  city: string;
  region?: string;
  postalCode: string;
  /**
   * Throughout the PayQuicker API, the usage of the 2-letter alpha code is used in place of the country name, e.g., for bank country or residential country.
   * The 2-letter codes adhere to the ISO 3166-1 spec and are listed here for convenience.
   */
  country: Countries;
  [key: string]: unknown;
}

export const bankAccountAddressSchema: Schema<BankAccountAddress> = expandoObject(
  {
    address1: ['address1', string()],
    address2: ['address2', optional(string())],
    address3: ['address3', optional(string())],
    city: ['city', string()],
    region: ['region', optional(string())],
    postalCode: ['postalCode', string()],
    country: ['country', countriesSchema],
  }
);
