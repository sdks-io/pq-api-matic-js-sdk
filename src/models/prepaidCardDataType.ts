/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for PrepaidCardDataType
 */
export enum PrepaidCardDataType {
  TEXT = 'TEXT',
  IMAGE = 'IMAGE',
}

/**
 * Schema for PrepaidCardDataType
 */
export const prepaidCardDataTypeSchema: Schema<PrepaidCardDataType> = stringEnum(
  PrepaidCardDataType
);
