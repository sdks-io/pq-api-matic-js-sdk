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
  BankAccountAddress,
  bankAccountAddressSchema,
} from './bankAccountAddress.js';
import {
  BankAccountField,
  bankAccountFieldSchema,
} from './bankAccountField.js';
import {
  BankAccountOwnership,
  bankAccountOwnershipSchema,
} from './bankAccountOwnership.js';
import {
  BankAccountStatuses,
  bankAccountStatusesSchema,
} from './bankAccountStatuses.js';
import {
  BankAccountTypes,
  bankAccountTypesSchema,
} from './bankAccountTypes.js';
import { Countries, countriesSchema } from './countries.js';
import { Currencies, currenciesSchema } from './currencies.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { MetadataItems, metadataItemsSchema } from './metadataItems.js';
import {
  TransferMethodTypes,
  transferMethodTypesSchema,
} from './transferMethodTypes.js';

export interface BankAccountResult {
  /** Unique identifier representing the [destination of funds](#/rest/models/structures/destination-token) */
  token?: string;
  /** Account [ownership types](#/rest/models/structures/bank-account-ownership) */
  bankAccountOwnershipType?: BankAccountOwnership;
  /**
   * Throughout the PayQuicker API, the usage of the 2-letter alpha code is used in place of the country name, e.g., for bank country or residential country.
   * The 2-letter codes adhere to the ISO 3166-1 spec and are listed here for convenience.
   */
  bankCountry?: Countries;
  /** [Currency code type](#/rest/models/structures/country) for the object */
  bankCurrency?: Currencies;
  address?: BankAccountAddress;
  /** Time object was [created](#/rest/models/structures/created-on) */
  createdOn?: string;
  /** User-supplied description of the bank account for reference */
  description?: string;
  fields?: BankAccountField[];
  /** Current verification status type of the [bank account](#/rest/models/structures/bank-account-status) */
  status?: BankAccountStatuses;
  /** Financial purpose of the [bank account](#/rest/models/structures/bank-account-type) */
  type?: BankAccountTypes;
  /** Optional transfer methods applicable only to bank and e-wallet transfers. */
  transferMethodType?: TransferMethodTypes;
  links?: HateoasSelfRef[];
  meta?: MetadataItems;
  [key: string]: unknown;
}

export const bankAccountResultSchema: Schema<BankAccountResult> = lazy(() =>
  expandoObject({
    token: ['token', optional(string())],
    bankAccountOwnershipType: [
      'bankAccountOwnershipType',
      optional(bankAccountOwnershipSchema),
    ],
    bankCountry: ['bankCountry', optional(countriesSchema)],
    bankCurrency: ['bankCurrency', optional(currenciesSchema)],
    address: ['address', optional(bankAccountAddressSchema)],
    createdOn: ['createdOn', optional(string())],
    description: ['description', optional(string())],
    fields: ['fields', optional(array(bankAccountFieldSchema))],
    status: ['status', optional(bankAccountStatusesSchema)],
    type: ['type', optional(bankAccountTypesSchema)],
    transferMethodType: [
      'transferMethodType',
      optional(transferMethodTypesSchema),
    ],
    links: ['links', optional(array(hateoasSelfRefSchema))],
    meta: ['meta', optional(metadataItemsSchema)],
  })
);
