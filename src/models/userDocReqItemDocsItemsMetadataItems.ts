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
  UserDocReqItemDocsItemsMetadataItemsNameItems,
  userDocReqItemDocsItemsMetadataItemsNameItemsSchema,
} from './userDocReqItemDocsItemsMetadataItemsNameItems.js';

export interface UserDocReqItemDocsItemsMetadataItems {
  dataType?: string;
  fieldType?: string;
  name?: UserDocReqItemDocsItemsMetadataItemsNameItems[];
  [key: string]: unknown;
}

export const userDocReqItemDocsItemsMetadataItemsSchema: Schema<UserDocReqItemDocsItemsMetadataItems> = lazy(
  () =>
    expandoObject({
      dataType: ['dataType', optional(string())],
      fieldType: ['fieldType', optional(string())],
      name: [
        'name',
        optional(array(userDocReqItemDocsItemsMetadataItemsNameItemsSchema)),
      ],
    })
);
