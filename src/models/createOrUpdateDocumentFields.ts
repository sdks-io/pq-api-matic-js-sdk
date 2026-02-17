/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, optional, Schema } from '../schema.js';
import { DocumentDetails, documentDetailsSchema } from './documentDetails.js';

export interface CreateOrUpdateDocumentFields {
  fields?: DocumentDetails[];
  [key: string]: unknown;
}

export const createOrUpdateDocumentFieldsSchema: Schema<CreateOrUpdateDocumentFields> = lazy(
  () =>
    expandoObject({
      fields: ['fields', optional(array(documentDetailsSchema))],
    })
);
