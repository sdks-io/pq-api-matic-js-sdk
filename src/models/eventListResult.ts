/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, Schema } from '../schema.js';
import { EventObject, eventObjectSchema } from './eventObject.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { ListMetadata, listMetadataSchema } from './listMetadata.js';

export interface EventListResult {
  payload: EventObject[];
  meta: ListMetadata;
  links: HateoasSelfRef[];
  [key: string]: unknown;
}

export const eventListResultSchema: Schema<EventListResult> = lazy(() =>
  expandoObject({
    payload: ['payload', array(eventObjectSchema)],
    meta: ['meta', listMetadataSchema],
    links: ['links', array(hateoasSelfRefSchema)],
  })
);
