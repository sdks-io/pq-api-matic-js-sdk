/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { expandoObject, Schema, string } from '../schema.js';

export interface ListMetadata {
  pageNo: string;
  pageSize: string;
  pageCount: string;
  recordCount: string;
  /** Timezone of the datetime objects in the response */
  timezone: string;
  requestRef: string;
  [key: string]: unknown;
}

export const listMetadataSchema: Schema<ListMetadata> = expandoObject({
  pageNo: ['pageNo', string()],
  pageSize: ['pageSize', string()],
  pageCount: ['pageCount', string()],
  recordCount: ['recordCount', string()],
  timezone: ['timezone', string()],
  requestRef: ['requestRef', string()],
});
