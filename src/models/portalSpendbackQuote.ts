/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  expandoObject,
  number,
  optional,
  Schema,
  string,
} from '../schema.js';
import { Currencies, currenciesSchema } from './currencies.js';

/** TODO */
export interface PortalSpendbackQuote {
  /** Allocated money to be sent in the transaction. */
  amount?: number;
  /** [Currency code type](#/rest/models/structures/country) for the object */
  currency?: Currencies;
  /** [Program identifier](#/rest/models/structures/program-user-id) for the user */
  programUserId?: string;
  /** Contact [email address](#/rest/models/structures/email-address) for the user account for the user account */
  email?: string;
  /** Unique identifier representing the [destination of funds](#/rest/models/structures/destination-token) */
  destinationToken?: string;
  /** Optional internal [memo](#/rest/models/structures/memo) not visible to the user */
  memo?: string;
  /** [Optional comments](#/rest/models/structures/notes) visible to the user */
  note?: string;
  /** [Unique value](#/rest/models/structures/client-transfer-id) provided by the client for the spendback */
  clientSpendbackId?: string;
  /** Determines whether the quote is [automatically accepted](#/rest/models/structures/auto-accept-quote) or if a `POST` utilizing the token for the quote is required. */
  autoAcceptQuote?: boolean;
  [key: string]: unknown;
}

export const portalSpendbackQuoteSchema: Schema<PortalSpendbackQuote> = expandoObject(
  {
    amount: ['amount', optional(number())],
    currency: ['currency', optional(currenciesSchema)],
    programUserId: ['programUserId', optional(string())],
    email: ['email', optional(string())],
    destinationToken: ['destinationToken', optional(string())],
    memo: ['memo', optional(string())],
    note: ['note', optional(string())],
    clientSpendbackId: ['clientSpendbackId', optional(string())],
    autoAcceptQuote: ['autoAcceptQuote', optional(boolean())],
  }
);
