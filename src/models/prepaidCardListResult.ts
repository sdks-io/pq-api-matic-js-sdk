/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, Schema } from '../schema.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { ListMetadata, listMetadataSchema } from './listMetadata.js';
import {
  PrepaidCardObject,
  prepaidCardObjectSchema,
} from './prepaidCardObject.js';

export interface PrepaidCardListResult {
  payload: PrepaidCardObject[];
  meta: ListMetadata;
  links: HateoasSelfRef[];
  [key: string]: unknown;
}

export const prepaidCardListResultSchema: Schema<PrepaidCardListResult> = lazy(
  () =>
    expandoObject({
      payload: ['payload', array(prepaidCardObjectSchema)],
      meta: ['meta', listMetadataSchema],
      links: ['links', array(hateoasSelfRefSchema)],
    })
);
