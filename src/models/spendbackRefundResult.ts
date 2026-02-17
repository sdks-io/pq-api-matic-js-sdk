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
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { MetadataItems, metadataItemsSchema } from './metadataItems.js';
import {
  TransferStatuses,
  transferStatusesSchema,
} from './transferStatuses.js';

export interface SpendbackRefundResult {
  /** [Token](#/rest/models/structures/token) representing the resource */
  token?: string;
  /** Reference ID in the PayQuicker Hosted Portal, if applicable. */
  portalId?: string;
  /** Money to be refunded from original payment */
  amount?: number;
  /** [Unique value](#/rest/models/structures/client-transfer-id) provided by the client for the transfer, utilized for reference and deduplication. */
  clientSpendbackRefundId?: string;
  /** Time object was [created](#/rest/models/structures/created-on) */
  created?: string;
  /** [Currency code type](#/rest/models/structures/country) for the object */
  currency?: Currencies;
  /** Optional internal [memo](#/rest/models/structures/memo) not visible to the user */
  memo?: string;
  /** [Optional comments](#/rest/models/structures/notes) visible to the user */
  note?: string;
  /** Unique identifier representing the [source of funds](#/rest/models/structures/source-token) */
  sourceToken?: string;
  /** Unique identifier representing the [destination of funds](#/rest/models/structures/destination-token) */
  destinationToken?: string;
  /** [Program identifier](#/rest/models/structures/program-user-id) for the user */
  programUserId?: string;
  /** Contact [email address](#/rest/models/structures/email-address) for the user account for the user account */
  email?: string;
  /** Current status of a [transfer](#/rest/models/structures/transfer) */
  status?: TransferStatuses;
  /** Auto-generated unique identifier representing a receipt, prefixed with `rcpt-`. */
  receiptToken?: string;
  links?: HateoasSelfRef[];
  meta?: MetadataItems;
  [key: string]: unknown;
}

export const spendbackRefundResultSchema: Schema<SpendbackRefundResult> = lazy(
  () =>
    expandoObject({
      token: ['token', optional(string())],
      portalId: ['portalId', optional(string())],
      amount: ['amount', optional(number())],
      clientSpendbackRefundId: ['clientSpendbackRefundId', optional(string())],
      created: ['created', optional(string())],
      currency: ['currency', optional(currenciesSchema)],
      memo: ['memo', optional(string())],
      note: ['note', optional(string())],
      sourceToken: ['sourceToken', optional(string())],
      destinationToken: ['destinationToken', optional(string())],
      programUserId: ['programUserId', optional(string())],
      email: ['email', optional(string())],
      status: ['status', optional(transferStatusesSchema)],
      receiptToken: ['receiptToken', optional(string())],
      links: ['links', optional(array(hateoasSelfRefSchema))],
      meta: ['meta', optional(metadataItemsSchema)],
    })
);
