/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { expandoObject, Schema, string } from '../schema.js';

export interface MetadataItems {
  /** Timezone of the datetime objects in the response */
  timezone: string;
  requestRef: string;
  [key: string]: unknown;
}

export const metadataItemsSchema: Schema<MetadataItems> = expandoObject({
  timezone: ['timezone', string()],
  requestRef: ['requestRef', string()],
});
