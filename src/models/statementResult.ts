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
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { MetadataItems, metadataItemsSchema } from './metadataItems.js';

export interface StatementResult {
  /** The string representation of the file content. */
  fileContents?: string;
  /** The name given to a computer file in order to distinguish it from other files */
  filename?: string;
  /** A label used to identify a type of data.  Acts like a file extension on the internet. */
  mimeType?: string;
  /** [Token](#/rest/models/structures/token) representing the resource */
  token?: string;
  /** Auto-generated unique identifier representing a user, prefixed with `user-`. */
  userToken?: string;
  /** Auto-generated unique identifier representing a dest, prefixed with dest-. */
  prepaidCardToken?: string;
  /** Beginning date and time of a prepaid card statement */
  from?: string;
  /** Ending date and time of a prepaid card statement */
  to?: string;
  links?: HateoasSelfRef[];
  meta?: MetadataItems;
  [key: string]: unknown;
}

export const statementResultSchema: Schema<StatementResult> = lazy(() =>
  expandoObject({
    fileContents: ['fileContents', optional(string())],
    filename: ['filename', optional(string())],
    mimeType: ['mimeType', optional(string())],
    token: ['token', optional(string())],
    userToken: ['userToken', optional(string())],
    prepaidCardToken: ['prepaidCardToken', optional(string())],
    from: ['from', optional(string())],
    to: ['to', optional(string())],
    links: ['links', optional(array(hateoasSelfRefSchema))],
    meta: ['meta', optional(metadataItemsSchema)],
  })
);
