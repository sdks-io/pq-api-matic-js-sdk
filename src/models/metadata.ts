/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { expandoObject, lazy, optional, Schema } from '../schema.js';
import { MetadataItems, metadataItemsSchema } from './metadataItems.js';

export interface Metadata {
  meta?: MetadataItems;
  [key: string]: unknown;
}

export const metadataSchema: Schema<Metadata> = lazy(() =>
  expandoObject({ meta: ['meta', optional(metadataItemsSchema)] })
);
