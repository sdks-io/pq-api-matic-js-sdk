/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, optional, Schema } from '../schema.js';
import { ListMetadata, listMetadataSchema } from './listMetadata.js';
import {
  UserDocumentRequirementItem,
  userDocumentRequirementItemSchema,
} from './userDocumentRequirementItem.js';

export interface DocumentRequirementsListResult {
  id?: UserDocumentRequirementItem[];
  meta?: ListMetadata;
  [key: string]: unknown;
}

export const documentRequirementsListResultSchema: Schema<DocumentRequirementsListResult> = lazy(
  () =>
    expandoObject({
      id: ['id', optional(array(userDocumentRequirementItemSchema))],
      meta: ['meta', optional(listMetadataSchema)],
    })
);
