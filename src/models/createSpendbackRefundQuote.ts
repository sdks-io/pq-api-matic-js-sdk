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

export interface CreateSpendbackRefundQuote {
  /** Money to be refunded from original payment */
  amount?: number;
  /** Unique identifier representing the [source of funds](#/rest/models/structures/source-token) */
  sourceToken?: string;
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
  /** [Unique value](#/rest/models/structures/client-transfer-id) provided by the client for the transfer, utilized for reference and deduplication. */
  clientSpendbackRefundId?: string;
  /** Determines whether the quote is [automatically accepted](#/rest/models/structures/auto-accept-quote) or if a `POST` utilizing the token for the quote is required. */
  autoAcceptQuote?: boolean;
  [key: string]: unknown;
}

export const createSpendbackRefundQuoteSchema: Schema<CreateSpendbackRefundQuote> = expandoObject(
  {
    amount: ['amount', optional(number())],
    sourceToken: ['sourceToken', optional(string())],
    programUserId: ['programUserId', optional(string())],
    email: ['email', optional(string())],
    destinationToken: ['destinationToken', optional(string())],
    memo: ['memo', optional(string())],
    note: ['note', optional(string())],
    clientSpendbackRefundId: ['clientSpendbackRefundId', optional(string())],
    autoAcceptQuote: ['autoAcceptQuote', optional(boolean())],
  }
);
