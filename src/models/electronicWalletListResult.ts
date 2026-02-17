/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, Schema } from '../schema.js';
import {
  ElectronicWalletObject,
  electronicWalletObjectSchema,
} from './electronicWalletObject.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { ListMetadata, listMetadataSchema } from './listMetadata.js';

export interface ElectronicWalletListResult {
  payload: ElectronicWalletObject[];
  meta: ListMetadata;
  links: HateoasSelfRef[];
  [key: string]: unknown;
}

export const electronicWalletListResultSchema: Schema<ElectronicWalletListResult> = lazy(
  () =>
    expandoObject({
      payload: ['payload', array(electronicWalletObjectSchema)],
      meta: ['meta', listMetadataSchema],
      links: ['links', array(hateoasSelfRefSchema)],
    })
);
