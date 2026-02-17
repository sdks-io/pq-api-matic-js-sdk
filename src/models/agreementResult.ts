/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  array,
  expandoObject,
  lazy,
  optional,
  Schema,
  string,
} from '../schema.js';
import { AgreementTypes, agreementTypesSchema } from './agreementTypes.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { MetadataItems, metadataItemsSchema } from './metadataItems.js';

export interface AgreementResult {
  /** [Token](#/rest/models/structures/token) representing the resource */
  token?: string;
  /** Program agreement content */
  contentBase64?: string;
  /** Full path of the URI to the content for the program agreement */
  url?: string;
  type?: AgreementTypes;
  links?: HateoasSelfRef[];
  meta?: MetadataItems;
  [key: string]: unknown;
}

export const agreementResultSchema: Schema<AgreementResult> = lazy(() =>
  expandoObject({
    token: ['token', optional(string())],
    contentBase64: ['contentBase64', optional(string())],
    url: ['url', optional(string())],
    type: ['type', optional(agreementTypesSchema)],
    links: ['links', optional(array(hateoasSelfRefSchema))],
    meta: ['meta', optional(metadataItemsSchema)],
  })
);
