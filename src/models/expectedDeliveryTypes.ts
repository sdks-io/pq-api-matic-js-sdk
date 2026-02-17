/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for ExpectedDeliveryTypes
 */
export enum ExpectedDeliveryTypes {
  SAMEDAY = 'SAME_DAY',
  NEXTBANKINGDAY = 'NEXT_BANKING_DAY',
}

/**
 * Schema for ExpectedDeliveryTypes
 */
export const expectedDeliveryTypesSchema: Schema<ExpectedDeliveryTypes> = stringEnum(
  ExpectedDeliveryTypes
);
