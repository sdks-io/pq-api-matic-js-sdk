/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, Schema } from '../schema.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { ListMetadata, listMetadataSchema } from './listMetadata.js';
import { TransferObject, transferObjectSchema } from './transferObject.js';

export interface TransferListResult {
  payload: TransferObject[];
  meta: ListMetadata;
  links: HateoasSelfRef[];
  [key: string]: unknown;
}

export const transferListResultSchema: Schema<TransferListResult> = lazy(() =>
  expandoObject({
    payload: ['payload', array(transferObjectSchema)],
    meta: ['meta', listMetadataSchema],
    links: ['links', array(hateoasSelfRefSchema)],
  })
);
