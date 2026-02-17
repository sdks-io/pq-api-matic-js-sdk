/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, optional, Schema } from '../schema.js';
import {
  BankAccountRequirement,
  bankAccountRequirementSchema,
} from './bankAccountRequirement.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { ListMetadata, listMetadataSchema } from './listMetadata.js';

export interface BankAccountRequirementListResult {
  payload?: BankAccountRequirement[];
  links?: HateoasSelfRef[];
  meta?: ListMetadata;
  [key: string]: unknown;
}

export const bankAccountRequirementListResultSchema: Schema<BankAccountRequirementListResult> = lazy(
  () =>
    expandoObject({
      payload: ['payload', optional(array(bankAccountRequirementSchema))],
      links: ['links', optional(array(hateoasSelfRefSchema))],
      meta: ['meta', optional(listMetadataSchema)],
    })
);
