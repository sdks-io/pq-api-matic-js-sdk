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
import { LockSideTypes, lockSideTypesSchema } from './lockSideTypes.js';
import {
  TransferMethodTypes,
  transferMethodTypesSchema,
} from './transferMethodTypes.js';

/** Response from a invitation request */
export interface PortalTransferQuote {
  /** Unique identifier representing the [source of funds](#/rest/models/structures/source-token) */
  sourceToken?: string;
  /** [Program identifier](#/rest/models/structures/program-user-id) for the user */
  programUserId?: string;
  /** Contact [email address](#/rest/models/structures/email-address) for the user account for the user account */
  email?: string;
  /** [Optional comments](#/rest/models/structures/notes) visible to the user */
  note?: string;
  /** Optional internal [memo](#/rest/models/structures/memo) not visible to the user */
  memo?: string;
  /** Determines whether the quote is [automatically accepted](#/rest/models/structures/auto-accept-quote) or if a `POST` utilizing the token for the quote is required. */
  autoAcceptQuote?: boolean;
  /** [Unique value](#/rest/models/structures/client-transfer-id) provided by the client for the transfer, utilized for reference and deduplication. */
  clientTransferId?: string;
  /** Allocated money to be sent in the transaction. */
  destinationAmount?: number;
  /** [Currency code type](#/rest/models/structures/country) for the object */
  destinationCurrency?: Currencies;
  /** Type of [lockside](page:additional-api-information/transfer-lockside-types) for transfers. */
  transferLockSide?: LockSideTypes;
  /** Optional transfer methods applicable only to bank and e-wallet transfers. */
  transferMethodType?: TransferMethodTypes;
  [key: string]: unknown;
}

export const portalTransferQuoteSchema: Schema<PortalTransferQuote> = expandoObject(
  {
    sourceToken: ['sourceToken', optional(string())],
    programUserId: ['programUserId', optional(string())],
    email: ['email', optional(string())],
    note: ['note', optional(string())],
    memo: ['memo', optional(string())],
    autoAcceptQuote: ['autoAcceptQuote', optional(boolean())],
    clientTransferId: ['clientTransferId', optional(string())],
    destinationAmount: ['destinationAmount', optional(number())],
    destinationCurrency: ['destinationCurrency', optional(currenciesSchema)],
    transferLockSide: ['transferLockSide', optional(lockSideTypesSchema)],
    transferMethodType: [
      'transferMethodType',
      optional(transferMethodTypesSchema),
    ],
  }
);
