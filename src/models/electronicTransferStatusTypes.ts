/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for ElectronicTransferStatusTypes
 */
export enum ElectronicTransferStatusTypes {
  INPROGRESS = 'IN_PROGRESS',
  PROCESSED = 'PROCESSED',
  FAILED = 'REFUNDED',
  REFUNDED = 'FAILED',
}

/**
 * Schema for ElectronicTransferStatusTypes
 */
export const electronicTransferStatusTypesSchema: Schema<ElectronicTransferStatusTypes> = stringEnum(
  ElectronicTransferStatusTypes
);
