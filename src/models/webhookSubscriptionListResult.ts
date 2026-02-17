/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, Schema } from '../schema.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { ListMetadata, listMetadataSchema } from './listMetadata.js';
import {
  WebhookSubscriptionObject,
  webhookSubscriptionObjectSchema,
} from './webhookSubscriptionObject.js';

export interface WebhookSubscriptionListResult {
  payload: WebhookSubscriptionObject[];
  meta: ListMetadata;
  links: HateoasSelfRef[];
  [key: string]: unknown;
}

export const webhookSubscriptionListResultSchema: Schema<WebhookSubscriptionListResult> = lazy(
  () =>
    expandoObject({
      payload: ['payload', array(webhookSubscriptionObjectSchema)],
      meta: ['meta', listMetadataSchema],
      links: ['links', array(hateoasSelfRefSchema)],
    })
);
