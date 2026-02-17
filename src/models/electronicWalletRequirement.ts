/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, optional, Schema } from '../schema.js';
import { Countries, countriesSchema } from './countries.js';
import { Currencies, currenciesSchema } from './currencies.js';
import {
  ElectronicWalletRequiredFields,
  electronicWalletRequiredFieldsSchema,
} from './electronicWalletRequiredFields.js';
import {
  ElectronicWalletTypes,
  electronicWalletTypesSchema,
} from './electronicWalletTypes.js';
import {
  FeeConfiguration,
  feeConfigurationSchema,
} from './feeConfiguration.js';

/** Classifies the electronic wallet [required](#/rest/models/structures/electronic-wallet-requirement) information */
export interface ElectronicWalletRequirement {
  /** Name of the electronic wallet */
  electronicWalletType?: ElectronicWalletTypes;
  /**
   * Throughout the PayQuicker API, the usage of the 2-letter alpha code is used in place of the country name, e.g., for bank country or residential country.
   * The 2-letter codes adhere to the ISO 3166-1 spec and are listed here for convenience.
   */
  electronicWalletCountry?: Countries;
  /** [Currency code type](#/rest/models/structures/country) for the object */
  electronicWalletCurrency?: Currencies;
  fee?: FeeConfiguration;
  /**
   * Throughout the PayQuicker API, the usage of the 2-letter alpha code is used in place of the country name, e.g., for bank country or residential country.
   * The 2-letter codes adhere to the ISO 3166-1 spec and are listed here for convenience.
   */
  sourceCountry?: Countries;
  /** [Currency code type](#/rest/models/structures/country) for the object */
  sourceCurrency?: Currencies;
  requirements?: ElectronicWalletRequiredFields[];
  [key: string]: unknown;
}

export const electronicWalletRequirementSchema: Schema<ElectronicWalletRequirement> = lazy(
  () =>
    expandoObject({
      electronicWalletType: [
        'electronicWalletType',
        optional(electronicWalletTypesSchema),
      ],
      electronicWalletCountry: [
        'electronicWalletCountry',
        optional(countriesSchema),
      ],
      electronicWalletCurrency: [
        'electronicWalletCurrency',
        optional(currenciesSchema),
      ],
      fee: ['fee', optional(feeConfigurationSchema)],
      sourceCountry: ['sourceCountry', optional(countriesSchema)],
      sourceCurrency: ['sourceCurrency', optional(currenciesSchema)],
      requirements: [
        'requirements',
        optional(array(electronicWalletRequiredFieldsSchema)),
      ],
    })
);
