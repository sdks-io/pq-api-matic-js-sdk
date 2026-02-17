/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { expandoObject, optional, Schema, string } from '../schema.js';

export interface UserDocReqItemDocsItemsMetadataItemsNameItems {
  language?: string;
  translation?: string;
  [key: string]: unknown;
}

export const userDocReqItemDocsItemsMetadataItemsNameItemsSchema: Schema<UserDocReqItemDocsItemsMetadataItemsNameItems> = expandoObject(
  {
    language: ['language', optional(string())],
    translation: ['translation', optional(string())],
  }
);
