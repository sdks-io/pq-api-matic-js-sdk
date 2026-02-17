/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, optional, Schema } from '../schema.js';
import { DocumentObject, documentObjectSchema } from './documentObject.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { ListMetadata, listMetadataSchema } from './listMetadata.js';

export interface DocumentListResult {
  payload: DocumentObject[];
  meta?: ListMetadata;
  links: HateoasSelfRef[];
  [key: string]: unknown;
}

export const documentListResultSchema: Schema<DocumentListResult> = lazy(() =>
  expandoObject({
    payload: ['payload', array(documentObjectSchema)],
    meta: ['meta', optional(listMetadataSchema)],
    links: ['links', array(hateoasSelfRefSchema)],
  })
);
