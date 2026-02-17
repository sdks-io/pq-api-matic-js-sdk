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
import { Countries, countriesSchema } from './countries.js';
import { Currencies, currenciesSchema } from './currencies.js';
import {
  ElectronicWalletField,
  electronicWalletFieldSchema,
} from './electronicWalletField.js';
import {
  ElectronicWalletStatuses,
  electronicWalletStatusesSchema,
} from './electronicWalletStatuses.js';
import {
  ElectronicWalletTypes,
  electronicWalletTypesSchema,
} from './electronicWalletTypes.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { MetadataItems, metadataItemsSchema } from './metadataItems.js';

export interface ElectronicWalletResult {
  /** Unique identifier representing the [destination of funds](#/rest/models/structures/destination-token) */
  token?: string;
  /** Name of the electronic wallet */
  type?: ElectronicWalletTypes;
  /**
   * Throughout the PayQuicker API, the usage of the 2-letter alpha code is used in place of the country name, e.g., for bank country or residential country.
   * The 2-letter codes adhere to the ISO 3166-1 spec and are listed here for convenience.
   */
  electronicWalletCountry?: Countries;
  /** [Currency code type](#/rest/models/structures/country) for the object */
  electronicWalletCurrency?: Currencies;
  /** Time object was [created](#/rest/models/structures/created-on) */
  createdOn?: string;
  fields?: ElectronicWalletField[];
  /** Current verification status type of the electronic wallet */
  status?: ElectronicWalletStatuses;
  links?: HateoasSelfRef[];
  meta?: MetadataItems;
  [key: string]: unknown;
}

export const electronicWalletResultSchema: Schema<ElectronicWalletResult> = lazy(
  () =>
    expandoObject({
      token: ['token', optional(string())],
      type: ['type', optional(electronicWalletTypesSchema)],
      electronicWalletCountry: [
        'electronicWalletCountry',
        optional(countriesSchema),
      ],
      electronicWalletCurrency: [
        'electronicWalletCurrency',
        optional(currenciesSchema),
      ],
      createdOn: ['createdOn', optional(string())],
      fields: ['fields', optional(array(electronicWalletFieldSchema))],
      status: ['status', optional(electronicWalletStatusesSchema)],
      links: ['links', optional(array(hateoasSelfRefSchema))],
      meta: ['meta', optional(metadataItemsSchema)],
    })
);
