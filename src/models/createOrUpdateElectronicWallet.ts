/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, optional, Schema } from '../schema.js';
import { Countries, countriesSchema } from './countries.js';
import { Currencies, currenciesSchema } from './currencies.js';
import {
  ElectronicWalletField,
  electronicWalletFieldSchema,
} from './electronicWalletField.js';
import {
  ElectronicWalletTypes,
  electronicWalletTypesSchema,
} from './electronicWalletTypes.js';

export interface CreateOrUpdateElectronicWallet {
  /** Name of the electronic wallet */
  type?: ElectronicWalletTypes;
  /**
   * Throughout the PayQuicker API, the usage of the 2-letter alpha code is used in place of the country name, e.g., for bank country or residential country.
   * The 2-letter codes adhere to the ISO 3166-1 spec and are listed here for convenience.
   */
  electronicWalletCountry?: Countries;
  /** [Currency code type](#/rest/models/structures/country) for the object */
  electronicWalletCurrency?: Currencies;
  fields?: ElectronicWalletField[];
  [key: string]: unknown;
}

export const createOrUpdateElectronicWalletSchema: Schema<CreateOrUpdateElectronicWallet> = lazy(
  () =>
    expandoObject({
      type: ['type', optional(electronicWalletTypesSchema)],
      electronicWalletCountry: [
        'electronicWalletCountry',
        optional(countriesSchema),
      ],
      electronicWalletCurrency: [
        'electronicWalletCurrency',
        optional(currenciesSchema),
      ],
      fields: ['fields', optional(array(electronicWalletFieldSchema))],
    })
);
