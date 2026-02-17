/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for JobTypes
 */
export enum JobTypes {
  PAYMENTS = 'PAYMENTS',
  INVITATIONS = 'INVITATIONS',
}

/**
 * Schema for JobTypes
 */
export const jobTypesSchema: Schema<JobTypes> = stringEnum(JobTypes);
