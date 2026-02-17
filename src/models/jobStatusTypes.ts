/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for JobStatusTypes
 */
export enum JobStatusTypes {
  COMPLETED = 'COMPLETED',
  APPROVED = 'APPROVED',
  CANCELLED = 'CANCELLED',
  FAILED = 'FAILED',
  INPROGRESS = 'IN_PROGRESS',
  PARSING = 'PARSING',
  PENDINGREVIEW = 'PENDING_REVIEW',
  PROCESSING = 'PROCESSING',
  SCHEDULED = 'SCHEDULED',
  SUBMITTED = 'SUBMITTED',
}

/**
 * Schema for JobStatusTypes
 */
export const jobStatusTypesSchema: Schema<JobStatusTypes> = stringEnum(
  JobStatusTypes
);
