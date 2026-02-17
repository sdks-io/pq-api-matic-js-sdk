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
import { CardProcessors, cardProcessorsSchema } from './cardProcessors.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { MetadataItems, metadataItemsSchema } from './metadataItems.js';
import { TokenPurposes, tokenPurposesSchema } from './tokenPurposes.js';

export interface PrepaidCardDataTokenResult {
  /** The processor type for the prepaid card */
  cardProcessorType: CardProcessors;
  /** Value of the target resource */
  resourceValue?: string;
  /** [Token](#/rest/models/structures/token) representing the resource */
  token?: string;
  /** Purpose of the token */
  tokenPurposeType: TokenPurposes;
  /** Full path of the URI to perform the request action against a prepaid card that replaces the need to build the URL with query params. */
  url?: string;
  links?: HateoasSelfRef[];
  meta?: MetadataItems;
  [key: string]: unknown;
}

export const prepaidCardDataTokenResultSchema: Schema<PrepaidCardDataTokenResult> = lazy(
  () =>
    expandoObject({
      cardProcessorType: ['cardProcessorType', cardProcessorsSchema],
      resourceValue: ['resourceValue', optional(string())],
      token: ['token', optional(string())],
      tokenPurposeType: ['tokenPurposeType', tokenPurposesSchema],
      url: ['url', optional(string())],
      links: ['links', optional(array(hateoasSelfRefSchema))],
      meta: ['meta', optional(metadataItemsSchema)],
    })
);
