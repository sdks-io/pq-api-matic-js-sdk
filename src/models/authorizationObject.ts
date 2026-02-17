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
import {
  PrepaidCardAuthorizations,
  prepaidCardAuthorizationsSchema,
} from './prepaidCardAuthorizations.js';
import { ReceiptStatuses, receiptStatusesSchema } from './receiptStatuses.js';
import { Signs, signsSchema } from './signs.js';
import { Translation, translationSchema } from './translation.js';

export interface AuthorizationObject {
  /** Financial types for the [prepaid card](page:resources/prepaid-cards) authorization. */
  type?: PrepaidCardAuthorizations;
  /** Time object was [created](#/rest/models/structures/created-on) */
  createdOn?: string;
  /** Receipt sign types */
  sign?: Signs;
  /** Unique identifier representing the [source of funds](#/rest/models/structures/source-token) */
  sourceToken?: string;
  /** Allocated money to be sent in the transaction. */
  amount?: number;
  /** [Currency code type](#/rest/models/structures/country) for the object */
  currency?: Currencies;
  /** Receipt status types */
  status?: ReceiptStatuses;
  descriptions?: Translation[];
  /** Date that the auth was created */
  authDate?: string;
  /** [Provider reference](#/rest/models/structures/identity-verification-provider-reference) used for performing identity checks for the provider */
  reference?: string;
  [key: string]: unknown;
}

export const authorizationObjectSchema: Schema<AuthorizationObject> = lazy(() =>
  expandoObject({
    type: ['type', optional(prepaidCardAuthorizationsSchema)],
    createdOn: ['createdOn', optional(string())],
    sign: ['sign', optional(signsSchema)],
    sourceToken: ['sourceToken', optional(string())],
    amount: ['amount', optional(number())],
    currency: ['currency', optional(currenciesSchema)],
    status: ['status', optional(receiptStatusesSchema)],
    descriptions: ['descriptions', optional(array(translationSchema))],
    authDate: ['authDate', optional(string())],
    reference: ['reference', optional(string())],
  })
);
