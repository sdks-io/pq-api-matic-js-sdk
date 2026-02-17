/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for ElectronicFundsTransferTypes
 */
export enum ElectronicFundsTransferTypes {
  MANUAL = 'MANUAL',
  AUTOMATIC = 'AUTOMATIC',
}

/**
 * Schema for ElectronicFundsTransferTypes
 */
export const electronicFundsTransferTypesSchema: Schema<ElectronicFundsTransferTypes> = stringEnum(
  ElectronicFundsTransferTypes
);
