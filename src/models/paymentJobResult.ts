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
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { JobStatusTypes, jobStatusTypesSchema } from './jobStatusTypes.js';
import { JobTypes, jobTypesSchema } from './jobTypes.js';
import { MetadataItems, metadataItemsSchema } from './metadataItems.js';
import { PaymentObject, paymentObjectSchema } from './paymentObject.js';

export interface PaymentJobResult {
  /** [Token](#/rest/models/structures/token) representing the resource */
  token?: string;
  /** Reference ID in the PayQuicker Hosted Portal, if applicable. */
  portalId?: string;
  /** The name given to a computer file in order to distinguish it from other files */
  filename?: string;
  /** [Token](#/rest/models/structures/token) representing the document */
  fileToken?: string;
  /** Time object was [created](#/rest/models/structures/created-on) */
  created?: string;
  /** [Transfer](#/rest/models/structures/not-before-or-after) is scheduled and will not process before this time. */
  notBefore?: string;
  count?: number;
  /** Job Types */
  type?: JobTypes;
  /** Job Status Types */
  status?: JobStatusTypes;
  items?: PaymentObject[];
  links?: HateoasSelfRef[];
  meta?: MetadataItems;
  [key: string]: unknown;
}

export const paymentJobResultSchema: Schema<PaymentJobResult> = lazy(() =>
  expandoObject({
    token: ['token', optional(string())],
    portalId: ['portalId', optional(string())],
    filename: ['filename', optional(string())],
    fileToken: ['fileToken', optional(string())],
    created: ['created', optional(string())],
    notBefore: ['notBefore', optional(string())],
    count: ['count', optional(number())],
    type: ['type', optional(jobTypesSchema)],
    status: ['status', optional(jobStatusTypesSchema)],
    items: ['items', optional(array(paymentObjectSchema))],
    links: ['links', optional(array(hateoasSelfRefSchema))],
    meta: ['meta', optional(metadataItemsSchema)],
  })
);
