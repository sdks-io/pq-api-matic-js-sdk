/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, Schema } from '../schema.js';
import { AgreementObject, agreementObjectSchema } from './agreementObject.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { ListMetadata, listMetadataSchema } from './listMetadata.js';

export interface AgreementListResultJson {
  payload: AgreementObject[];
  meta: ListMetadata;
  links: HateoasSelfRef[];
  [key: string]: unknown;
}

export const agreementListResultJsonSchema: Schema<AgreementListResultJson> = lazy(
  () =>
    expandoObject({
      payload: ['payload', array(agreementObjectSchema)],
      meta: ['meta', listMetadataSchema],
      links: ['links', array(hateoasSelfRefSchema)],
    })
);
