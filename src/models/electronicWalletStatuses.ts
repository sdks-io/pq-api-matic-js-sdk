/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for ElectronicWalletStatuses
 */
export enum ElectronicWalletStatuses {
  ACTIVE = 'ACTIVE',
  DELETED = 'DELETED',
  PENDINGVERIFICATION = 'PENDING_VERIFICATION',
  VERIFIED = 'VERIFIED',
  UNKNOWN = 'UNKNOWN',
}

/**
 * Schema for ElectronicWalletStatuses
 */
export const electronicWalletStatusesSchema: Schema<ElectronicWalletStatuses> = stringEnum(
  ElectronicWalletStatuses
);
