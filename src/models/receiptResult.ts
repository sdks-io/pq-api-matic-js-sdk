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
import { FxRate, fxRateSchema } from './fxRate.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { MetadataItems, metadataItemsSchema } from './metadataItems.js';
import {
  ReceiptDescriptions,
  receiptDescriptionsSchema,
} from './receiptDescriptions.js';
import { ReceiptDetails, receiptDetailsSchema } from './receiptDetails.js';
import { ReceiptStatuses, receiptStatusesSchema } from './receiptStatuses.js';
import { Signs, signsSchema } from './signs.js';
import { TransferTypes, transferTypesSchema } from './transferTypes.js';

export interface ReceiptResult {
  /** Auto-generated unique identifier representing a receipt, prefixed with `rcpt-`. */
  token?: string;
  /** [Transfer type](#/rest/models/structures/transfer-type) */
  type?: TransferTypes;
  /** Time object was [created](#/rest/models/structures/created-on) */
  createdOn?: string;
  /** Receipt sign types */
  sign?: Signs;
  /** Unique identifier representing the [source of funds](#/rest/models/structures/source-token) */
  sourceToken?: string;
  /** Unique identifier representing the [destination of funds](#/rest/models/structures/destination-token) */
  destinationToken?: string;
  /** Allocated money to be sent in the transaction. */
  amount?: number;
  /** [Currency code type](#/rest/models/structures/country) for the object */
  currency?: Currencies;
  /** Receipt status types */
  status?: ReceiptStatuses;
  descriptions?: ReceiptDescriptions[];
  /** The delivery details of a Bank transfer with the minimum and maximum delivery in minutes or the expected delivery time. */
  deliveryDetails?: DeliveryDetails;
  details?: ReceiptDetails;
  /** Exchange rate */
  fxRate?: FxRate;
  links?: HateoasSelfRef[];
  meta?: MetadataItems;
  [key: string]: unknown;
}

export const receiptResultSchema: Schema<ReceiptResult> = lazy(() =>
  expandoObject({
    token: ['token', optional(string())],
    type: ['type', optional(transferTypesSchema)],
    createdOn: ['createdOn', optional(string())],
    sign: ['sign', optional(signsSchema)],
    sourceToken: ['sourceToken', optional(string())],
    destinationToken: ['destinationToken', optional(string())],
    amount: ['amount', optional(number())],
    currency: ['currency', optional(currenciesSchema)],
    status: ['status', optional(receiptStatusesSchema)],
    descriptions: ['descriptions', optional(array(receiptDescriptionsSchema))],
    deliveryDetails: ['deliveryDetails', optional(deliveryDetailsSchema)],
    details: ['details', optional(receiptDetailsSchema)],
    fxRate: ['fxRate', optional(fxRateSchema)],
    links: ['links', optional(array(hateoasSelfRefSchema))],
    meta: ['meta', optional(metadataItemsSchema)],
  })
);
