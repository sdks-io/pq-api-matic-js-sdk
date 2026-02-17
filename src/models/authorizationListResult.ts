/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, Schema } from '../schema.js';
import {
  AuthorizationObject,
  authorizationObjectSchema,
} from './authorizationObject.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { ListMetadata, listMetadataSchema } from './listMetadata.js';

export interface AuthorizationListResult {
  payload: AuthorizationObject[];
  meta: ListMetadata;
  links: HateoasSelfRef[];
  [key: string]: unknown;
}

export const authorizationListResultSchema: Schema<AuthorizationListResult> = lazy(
  () =>
    expandoObject({
      payload: ['payload', array(authorizationObjectSchema)],
      meta: ['meta', listMetadataSchema],
      links: ['links', array(hateoasSelfRefSchema)],
    })
);
