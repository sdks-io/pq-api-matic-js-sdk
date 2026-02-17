/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, Schema } from '../schema.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { ListMetadata, listMetadataSchema } from './listMetadata.js';
import { StatementObject, statementObjectSchema } from './statementObject.js';

export interface StatementListResult {
  payload: StatementObject[];
  meta: ListMetadata;
  links: HateoasSelfRef[];
  [key: string]: unknown;
}

export const statementListResultSchema: Schema<StatementListResult> = lazy(() =>
  expandoObject({
    payload: ['payload', array(statementObjectSchema)],
    meta: ['meta', listMetadataSchema],
    links: ['links', array(hateoasSelfRefSchema)],
  })
);
