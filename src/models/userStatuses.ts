/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for UserStatuses
 */
export enum UserStatuses {
  ACTIVE = 'ACTIVE',
  CLOSED = 'CLOSED',
  INPROGRESS = 'IN_PROGRESS',
}

/**
 * Schema for UserStatuses
 */
export const userStatusesSchema: Schema<UserStatuses> = stringEnum(
  UserStatuses
);
