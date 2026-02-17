/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, Schema } from '../schema.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { ListMetadata, listMetadataSchema } from './listMetadata.js';
import {
  PaymentJobObject,
  paymentJobObjectSchema,
} from './paymentJobObject.js';

export interface PaymentJobListResult {
  payload: PaymentJobObject[];
  meta: ListMetadata;
  links: HateoasSelfRef[];
  [key: string]: unknown;
}

export const paymentJobListResultSchema: Schema<PaymentJobListResult> = lazy(
  () =>
    expandoObject({
      payload: ['payload', array(paymentJobObjectSchema)],
      meta: ['meta', listMetadataSchema],
      links: ['links', array(hateoasSelfRefSchema)],
    })
);
