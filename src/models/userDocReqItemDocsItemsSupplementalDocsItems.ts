/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { expandoObject, optional, Schema, string } from '../schema.js';
import {
  DocumentStatusTypes,
  documentStatusTypesSchema,
} from './documentStatusTypes.js';
import { DocumentTypes, documentTypesSchema } from './documentTypes.js';

export interface UserDocReqItemDocsItemsSupplementalDocsItems {
  /** Full path of the URI used for this object */
  exampleImage?: string;
  /** Status Type of a document */
  status?: DocumentStatusTypes;
  /** Indicates the enums for KYC. */
  type?: DocumentTypes;
  [key: string]: unknown;
}

export const userDocReqItemDocsItemsSupplementalDocsItemsSchema: Schema<UserDocReqItemDocsItemsSupplementalDocsItems> = expandoObject(
  {
    exampleImage: ['exampleImage', optional(string())],
    status: ['status', optional(documentStatusTypesSchema)],
    type: ['type', optional(documentTypesSchema)],
  }
);
