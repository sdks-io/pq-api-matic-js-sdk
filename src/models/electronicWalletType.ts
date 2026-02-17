/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { expandoObject, Schema } from '../schema.js';
import { Countries, countriesSchema } from './countries.js';
import { Currencies, currenciesSchema } from './currencies.js';
import {
  ElectronicWalletTypes,
  electronicWalletTypesSchema,
} from './electronicWalletTypes.js';

/** Classifies the electronic wallet [required](#/rest/models/structures/electronic-wallet-type) configuration */
export interface ElectronicWalletType {
  /** Name of the electronic wallet */
  type: ElectronicWalletTypes;
  /**
   * Throughout the PayQuicker API, the usage of the 2-letter alpha code is used in place of the country name, e.g., for bank country or residential country.
   * The 2-letter codes adhere to the ISO 3166-1 spec and are listed here for convenience.
   */
  electronicWalletCountry: Countries;
  /** [Currency code type](#/rest/models/structures/country) for the object */
  electronicWalletCurrency: Currencies;
  [key: string]: unknown;
}

export const electronicWalletTypeSchema: Schema<ElectronicWalletType> = expandoObject(
  {
    type: ['type', electronicWalletTypesSchema],
    electronicWalletCountry: ['electronicWalletCountry', countriesSchema],
    electronicWalletCurrency: ['electronicWalletCurrency', currenciesSchema],
  }
);
