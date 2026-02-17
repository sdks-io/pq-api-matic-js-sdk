/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for TokenPurposes
 */
export enum TokenPurposes {
  CARDOPERATION = 'CARD_OPERATION',
  PINOPERATION = 'PIN_OPERATION',
}

/**
 * Schema for TokenPurposes
 */
export const tokenPurposesSchema: Schema<TokenPurposes> = stringEnum(
  TokenPurposes
);
