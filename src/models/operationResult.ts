/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { boolean, expandoObject, optional, Schema } from '../schema.js';

export interface OperationResult {
  /** The result of the api operation */
  result?: boolean;
  [key: string]: unknown;
}

export const operationResultSchema: Schema<OperationResult> = expandoObject({
  result: ['result', optional(boolean())],
});
