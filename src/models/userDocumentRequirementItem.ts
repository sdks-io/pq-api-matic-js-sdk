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
  UserDocumentRequirementItemDocumentsItems,
  userDocumentRequirementItemDocumentsItemsSchema,
} from './userDocumentRequirementItemDocumentsItems.js';

export interface UserDocumentRequirementItem {
  countryOfBirth?: string;
  countryOfNationality?: string;
  documents?: UserDocumentRequirementItemDocumentsItems[];
  [key: string]: unknown;
}

export const userDocumentRequirementItemSchema: Schema<UserDocumentRequirementItem> = lazy(
  () =>
    expandoObject({
      countryOfBirth: ['countryOfBirth', optional(string())],
      countryOfNationality: ['countryOfNationality', optional(string())],
      documents: [
        'documents',
        optional(array(userDocumentRequirementItemDocumentsItemsSchema)),
      ],
    })
);
