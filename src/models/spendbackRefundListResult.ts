/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, Schema } from '../schema.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { ListMetadata, listMetadataSchema } from './listMetadata.js';
import {
  SpendbackRefundObject,
  spendbackRefundObjectSchema,
} from './spendbackRefundObject.js';

export interface SpendbackRefundListResult {
  payload: SpendbackRefundObject[];
  meta: ListMetadata;
  links: HateoasSelfRef[];
  [key: string]: unknown;
}

export const spendbackRefundListResultSchema: Schema<SpendbackRefundListResult> = lazy(
  () =>
    expandoObject({
      payload: ['payload', array(spendbackRefundObjectSchema)],
      meta: ['meta', listMetadataSchema],
      links: ['links', array(hateoasSelfRefSchema)],
    })
);
