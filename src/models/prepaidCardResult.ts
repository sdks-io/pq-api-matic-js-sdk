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
  BankAccountField,
  bankAccountFieldSchema,
} from './bankAccountField.js';
import { CardNetworks, cardNetworksSchema } from './cardNetworks.js';
import { Countries, countriesSchema } from './countries.js';
import { Currencies, currenciesSchema } from './currencies.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { MetadataItems, metadataItemsSchema } from './metadataItems.js';
import {
  PrepaidCardCapabilities,
  prepaidCardCapabilitiesSchema,
} from './prepaidCardCapabilities.js';
import {
  PrepaidCardStatuses,
  prepaidCardStatusesSchema,
} from './prepaidCardStatuses.js';

export interface PrepaidCardResult {
  /** [Token](#/rest/models/structures/token) representing the resource */
  token?: string;
  /** Major [credit card network](#/rest/models/structures/card-network) types */
  cardNetwork?: CardNetworks;
  /** Unique number on the prepaid card */
  cardNumber?: string;
  /** [Package](#/rest/models/structures/prepaid-card-package) for the card being displayed, including artwork, packaging, and delivery method */
  cardPackage?: string;
  /**
   * Throughout the PayQuicker API, the usage of the 2-letter alpha code is used in place of the country name, e.g., for bank country or residential country.
   * The 2-letter codes adhere to the ISO 3166-1 spec and are listed here for convenience.
   */
  country?: Countries;
  /** Time object was [created](#/rest/models/structures/created-on) */
  createdOn?: string;
  /** [Currency code type](#/rest/models/structures/country) for the object */
  currency?: Currencies;
  /** Three- or four-digit [Card Verification Value (CVV)](#/rest/models/structures/cvv) number displayed on the back of a credit or debit card */
  cvv?: string;
  /** Date and time the object will [expire](#/rest/models/structures/expiration) */
  expires?: string;
  /** Current [status](#/rest/models/structures/prepaid-card-status) of the prepaid card */
  status?: PrepaidCardStatuses;
  bankInDetails?: BankAccountField[];
  capabilities?: PrepaidCardCapabilities[];
  /** Auto-generated unique identifier representing a user, prefixed with `user-`. */
  userToken?: string;
  links?: HateoasSelfRef[];
  meta?: MetadataItems;
  [key: string]: unknown;
}

export const prepaidCardResultSchema: Schema<PrepaidCardResult> = lazy(() =>
  expandoObject({
    token: ['token', optional(string())],
    cardNetwork: ['cardNetwork', optional(cardNetworksSchema)],
    cardNumber: ['cardNumber', optional(string())],
    cardPackage: ['cardPackage', optional(string())],
    country: ['country', optional(countriesSchema)],
    createdOn: ['createdOn', optional(string())],
    currency: ['currency', optional(currenciesSchema)],
    cvv: ['cvv', optional(string())],
    expires: ['expires', optional(string())],
    status: ['status', optional(prepaidCardStatusesSchema)],
    bankInDetails: ['bankInDetails', optional(array(bankAccountFieldSchema))],
    capabilities: [
      'capabilities',
      optional(array(prepaidCardCapabilitiesSchema)),
    ],
    userToken: ['userToken', optional(string())],
    links: ['links', optional(array(hateoasSelfRefSchema))],
    meta: ['meta', optional(metadataItemsSchema)],
  })
);
