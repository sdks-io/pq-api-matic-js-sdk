/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, optional, Schema } from '../schema.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { IdvCheckObject, idvCheckObjectSchema } from './idvCheckObject.js';
import { ListMetadata, listMetadataSchema } from './listMetadata.js';

export interface IdvCheckListResult {
  payload: IdvCheckObject[];
  meta?: ListMetadata;
  links: HateoasSelfRef[];
  [key: string]: unknown;
}

export const idvCheckListResultSchema: Schema<IdvCheckListResult> = lazy(() =>
  expandoObject({
    payload: ['payload', array(idvCheckObjectSchema)],
    meta: ['meta', optional(listMetadataSchema)],
    links: ['links', array(hateoasSelfRefSchema)],
  })
);
