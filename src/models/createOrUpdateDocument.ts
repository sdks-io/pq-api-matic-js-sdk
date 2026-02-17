/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { expandoObject, lazy, optional, Schema, unknown } from '../schema.js';
import {
  CreateOrUpdateDocumentFields,
  createOrUpdateDocumentFieldsSchema,
} from './createOrUpdateDocumentFields.js';

export interface CreateOrUpdateDocument {
  fields?: CreateOrUpdateDocumentFields;
  /** Document to be uploaded */
  upload?: unknown;
  [key: string]: unknown;
}

export const createOrUpdateDocumentSchema: Schema<CreateOrUpdateDocument> = lazy(
  () =>
    expandoObject({
      fields: ['fields', optional(createOrUpdateDocumentFieldsSchema)],
      upload: ['upload', optional(unknown())],
    })
);
