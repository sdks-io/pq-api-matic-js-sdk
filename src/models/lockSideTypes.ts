/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for LockSideTypes
 */
export enum LockSideTypes {
  SOURCE = 'SOURCE',
  DESTINATION = 'DESTINATION',
}

/**
 * Schema for LockSideTypes
 */
export const lockSideTypesSchema: Schema<LockSideTypes> = stringEnum(
  LockSideTypes
);
