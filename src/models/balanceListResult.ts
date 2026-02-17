/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, Schema } from '../schema.js';
import { BalanceObject, balanceObjectSchema } from './balanceObject.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { ListMetadata, listMetadataSchema } from './listMetadata.js';

export interface BalanceListResult {
  payload: BalanceObject[];
  meta: ListMetadata;
  links: HateoasSelfRef[];
  [key: string]: unknown;
}

export const balanceListResultSchema: Schema<BalanceListResult> = lazy(() =>
  expandoObject({
    payload: ['payload', array(balanceObjectSchema)],
    meta: ['meta', listMetadataSchema],
    links: ['links', array(hateoasSelfRefSchema)],
  })
);
