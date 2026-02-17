/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, optional, Schema } from '../schema.js';
import {
  ElectronicWalletRequirement,
  electronicWalletRequirementSchema,
} from './electronicWalletRequirement.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { ListMetadata, listMetadataSchema } from './listMetadata.js';

export interface ElectronicWalletRequirementListResult {
  payload?: ElectronicWalletRequirement[];
  links?: HateoasSelfRef[];
  meta?: ListMetadata;
  [key: string]: unknown;
}

export const electronicWalletRequirementListResultSchema: Schema<ElectronicWalletRequirementListResult> = lazy(
  () =>
    expandoObject({
      payload: ['payload', optional(array(electronicWalletRequirementSchema))],
      links: ['links', optional(array(hateoasSelfRefSchema))],
      meta: ['meta', optional(listMetadataSchema)],
    })
);
