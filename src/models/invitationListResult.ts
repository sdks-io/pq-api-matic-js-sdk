/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, Schema } from '../schema.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import {
  InvitationObject,
  invitationObjectSchema,
} from './invitationObject.js';
import { ListMetadata, listMetadataSchema } from './listMetadata.js';

export interface InvitationListResult {
  payload: InvitationObject[];
  meta: ListMetadata;
  links: HateoasSelfRef[];
  [key: string]: unknown;
}

export const invitationListResultSchema: Schema<InvitationListResult> = lazy(
  () =>
    expandoObject({
      payload: ['payload', array(invitationObjectSchema)],
      meta: ['meta', listMetadataSchema],
      links: ['links', array(hateoasSelfRefSchema)],
    })
);
