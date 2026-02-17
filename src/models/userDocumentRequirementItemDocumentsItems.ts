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
import {
  DocumentStatusTypes,
  documentStatusTypesSchema,
} from './documentStatusTypes.js';
import { DocumentTypes, documentTypesSchema } from './documentTypes.js';
import {
  UserDocReqItemDocsItemsMetadataItems,
  userDocReqItemDocsItemsMetadataItemsSchema,
} from './userDocReqItemDocsItemsMetadataItems.js';
import {
  UserDocReqItemDocsItemsSupplementalDocsItems,
  userDocReqItemDocsItemsSupplementalDocsItemsSchema,
} from './userDocReqItemDocsItemsSupplementalDocsItems.js';

export interface UserDocumentRequirementItemDocumentsItems {
  /** Full path of the URI used for this object */
  exampleImage?: string;
  supplementalDocuments?: UserDocReqItemDocsItemsSupplementalDocsItems[];
  metadata?: UserDocReqItemDocsItemsMetadataItems[];
  /** Status Type of a document */
  status?: DocumentStatusTypes;
  /** Indicates the enums for KYC. */
  type?: DocumentTypes;
  [key: string]: unknown;
}

export const userDocumentRequirementItemDocumentsItemsSchema: Schema<UserDocumentRequirementItemDocumentsItems> = lazy(
  () =>
    expandoObject({
      exampleImage: ['exampleImage', optional(string())],
      supplementalDocuments: [
        'supplementalDocuments',
        optional(array(userDocReqItemDocsItemsSupplementalDocsItemsSchema)),
      ],
      metadata: [
        'metadata',
        optional(array(userDocReqItemDocsItemsMetadataItemsSchema)),
      ],
      status: ['status', optional(documentStatusTypesSchema)],
      type: ['type', optional(documentTypesSchema)],
    })
);
