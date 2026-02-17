/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for PrepaidCardImageSide
 */
export enum PrepaidCardImageSide {
  FRONT = 'FRONT',
  BACK = 'BACK',
}

/**
 * Schema for PrepaidCardImageSide
 */
export const prepaidCardImageSideSchema: Schema<PrepaidCardImageSide> = stringEnum(
  PrepaidCardImageSide
);
