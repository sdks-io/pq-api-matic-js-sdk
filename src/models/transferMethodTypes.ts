/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for TransferMethodTypes
 */
export enum TransferMethodTypes {
  IACH = 'IACH',
  WIRE = 'WIRE',
  USSAMEDAYIACH = 'US_SAMEDAY_IACH',
  STANDARDEWALLET = 'STANDARD_EWALLET',
  STANDARDPOST = 'STANDARD_POST',
}

/**
 * Schema for TransferMethodTypes
 */
export const transferMethodTypesSchema: Schema<TransferMethodTypes> = stringEnum(
  TransferMethodTypes
);
