/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { ApiError } from '../core.js';

/**
 * Creates an instance of ApiErrorResult
 */
interface ApiErrorResult {
  /** Error Severity */
  severity: string;
  /** Error Code Name */
  error: string;
  /** Error Code Number */
  code: number;
  /** Description of the error. */
  message: string;
  /** Reference ID for issue tracking. */
  referenceId: string;
  /** Timestamp of when the error occurred. */
  timestamp: string;
  /** Request reference for issue tracking. */
  requestRef?: string;
  [key: string]: unknown;
}

export class ApiErrorResultError extends ApiError<ApiErrorResult> {}
