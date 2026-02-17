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
import { DocumentDetails, documentDetailsSchema } from './documentDetails.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { MetadataItems, metadataItemsSchema } from './metadataItems.js';

export interface DocumentResult {
  /** Time object was [created](#/rest/models/structures/created-on) */
  createDate: string;
  fields?: DocumentDetails[];
  /** The name given to a computer file in order to distinguish it from other files */
  filename?: string;
  /** A label used to identify a type of data.  Acts like a file extension on the internet. */
  mimeType?: string;
  /** [Token](#/rest/models/structures/token) representing the document */
  token: string;
  links: HateoasSelfRef[];
  meta?: MetadataItems;
  [key: string]: unknown;
}

export const documentResultSchema: Schema<DocumentResult> = lazy(() =>
  expandoObject({
    createDate: ['createDate', string()],
    fields: ['fields', optional(array(documentDetailsSchema))],
    filename: ['filename', optional(string())],
    mimeType: ['mimeType', optional(string())],
    token: ['token', string()],
    links: ['links', array(hateoasSelfRefSchema)],
    meta: ['meta', optional(metadataItemsSchema)],
  })
);
