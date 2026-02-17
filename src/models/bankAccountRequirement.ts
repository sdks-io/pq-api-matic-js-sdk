/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, optional, Schema } from '../schema.js';
import {
  BankAccountRequiredFields,
  bankAccountRequiredFieldsSchema,
} from './bankAccountRequiredFields.js';
import { Countries, countriesSchema } from './countries.js';
import { Currencies, currenciesSchema } from './currencies.js';
import {
  FeeConfiguration,
  feeConfigurationSchema,
} from './feeConfiguration.js';

/** Classifies the bank account [required](#/rest/models/structures/bank-account-requirement) information */
export interface BankAccountRequirement {
  /**
   * Throughout the PayQuicker API, the usage of the 2-letter alpha code is used in place of the country name, e.g., for bank country or residential country.
   * The 2-letter codes adhere to the ISO 3166-1 spec and are listed here for convenience.
   */
  bankCountry?: Countries;
  /** [Currency code type](#/rest/models/structures/country) for the object */
  bankCurrency?: Currencies;
  fee?: FeeConfiguration;
  /**
   * Throughout the PayQuicker API, the usage of the 2-letter alpha code is used in place of the country name, e.g., for bank country or residential country.
   * The 2-letter codes adhere to the ISO 3166-1 spec and are listed here for convenience.
   */
  sourceCountry?: Countries;
  /** [Currency code type](#/rest/models/structures/country) for the object */
  sourceCurrency?: Currencies;
  requirements?: BankAccountRequiredFields[];
  [key: string]: unknown;
}

export const bankAccountRequirementSchema: Schema<BankAccountRequirement> = lazy(
  () =>
    expandoObject({
      bankCountry: ['bankCountry', optional(countriesSchema)],
      bankCurrency: ['bankCurrency', optional(currenciesSchema)],
      fee: ['fee', optional(feeConfigurationSchema)],
      sourceCountry: ['sourceCountry', optional(countriesSchema)],
      sourceCurrency: ['sourceCurrency', optional(currenciesSchema)],
      requirements: [
        'requirements',
        optional(array(bankAccountRequiredFieldsSchema)),
      ],
    })
);
