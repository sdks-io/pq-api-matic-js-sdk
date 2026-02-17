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
import { DeliveryDetails, deliveryDetailsSchema } from './deliveryDetails.js';
import { FeeDistribution, feeDistributionSchema } from './feeDistribution.js';
import { FxRate, fxRateSchema } from './fxRate.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { LockSideTypes, lockSideTypesSchema } from './lockSideTypes.js';
import { MetadataItems, metadataItemsSchema } from './metadataItems.js';
import {
  TransferMethodTypes,
  transferMethodTypesSchema,
} from './transferMethodTypes.js';
import {
  TransferStatuses,
  transferStatusesSchema,
} from './transferStatuses.js';

export interface TransferResult {
  /** [Token](#/rest/models/structures/token) representing the resource */
  token?: string;
  /** Reference ID in the PayQuicker Hosted Portal, if applicable. */
  portalId?: string;
  /** [Unique value](#/rest/models/structures/client-transfer-id) provided by the client for the transfer, utilized for reference and deduplication. */
  clientTransferId?: string;
  /** Time object was [created](#/rest/models/structures/created-on) */
  created?: string;
  /** The delivery details of a Bank transfer with the minimum and maximum delivery in minutes or the expected delivery time. */
  deliveryDetails?: DeliveryDetails;
  /** Allocated money to be sent in the transaction. */
  destinationAmount?: number;
  /** [Currency code type](#/rest/models/structures/country) for the object */
  destinationCurrency?: Currencies;
  /** Unique identifier representing the [destination of funds](#/rest/models/structures/destination-token) */
  destinationToken?: string;
  fee?: FeeDistribution;
  /** Exchange rate */
  fxRate?: FxRate;
  /** Optional internal [memo](#/rest/models/structures/memo) not visible to the user */
  memo?: string;
  /** [Optional comments](#/rest/models/structures/notes) visible to the user */
  note?: string;
  /** Unique identifier representing the [source of funds](#/rest/models/structures/source-token) */
  sourceToken?: string;
  /** [Program identifier](#/rest/models/structures/program-user-id) for the user */
  programUserId?: string;
  /** Contact [email address](#/rest/models/structures/email-address) for the user account for the user account */
  email?: string;
  /** Current status of a [transfer](#/rest/models/structures/transfer) */
  status?: TransferStatuses;
  /** Auto-generated unique identifier representing a receipt, prefixed with `rcpt-`. */
  receiptToken?: string;
  /** Type of [lockside](page:additional-api-information/transfer-lockside-types) for transfers. */
  transferLockSide?: LockSideTypes;
  /** Optional transfer methods applicable only to bank and e-wallet transfers. */
  transferMethodType?: TransferMethodTypes;
  links?: HateoasSelfRef[];
  meta?: MetadataItems;
  [key: string]: unknown;
}

export const transferResultSchema: Schema<TransferResult> = lazy(() =>
  expandoObject({
    token: ['token', optional(string())],
    portalId: ['portalId', optional(string())],
    clientTransferId: ['clientTransferId', optional(string())],
    created: ['created', optional(string())],
    deliveryDetails: ['deliveryDetails', optional(deliveryDetailsSchema)],
    destinationAmount: ['destinationAmount', optional(number())],
    destinationCurrency: ['destinationCurrency', optional(currenciesSchema)],
    destinationToken: ['destinationToken', optional(string())],
    fee: ['fee', optional(feeDistributionSchema)],
    fxRate: ['fxRate', optional(fxRateSchema)],
    memo: ['memo', optional(string())],
    note: ['note', optional(string())],
    sourceToken: ['sourceToken', optional(string())],
    programUserId: ['programUserId', optional(string())],
    email: ['email', optional(string())],
    status: ['status', optional(transferStatusesSchema)],
    receiptToken: ['receiptToken', optional(string())],
    transferLockSide: ['transferLockSide', optional(lockSideTypesSchema)],
    transferMethodType: [
      'transferMethodType',
      optional(transferMethodTypesSchema),
    ],
    links: ['links', optional(array(hateoasSelfRefSchema))],
    meta: ['meta', optional(metadataItemsSchema)],
  })
);
