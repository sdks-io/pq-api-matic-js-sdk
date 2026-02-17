/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, Schema } from '../schema.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { ListMetadata, listMetadataSchema } from './listMetadata.js';
import { ProgramObject, programObjectSchema } from './programObject.js';

export interface ProgramListResult {
  payload: ProgramObject[];
  meta: ListMetadata;
  links: HateoasSelfRef[];
  [key: string]: unknown;
}

export const programListResultSchema: Schema<ProgramListResult> = lazy(() =>
  expandoObject({
    payload: ['payload', array(programObjectSchema)],
    meta: ['meta', listMetadataSchema],
    links: ['links', array(hateoasSelfRefSchema)],
  })
);
