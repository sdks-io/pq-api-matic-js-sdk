/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for ElectronicWalletFields
 */
export enum ElectronicWalletFields {
  Undefined = 'UNDEFINED',
  ACCOUNTNUMBER = 'ACCOUNT_NUMBER',
  GOVERNMENTID = 'GOVERNMENT_ID',
}

/**
 * Schema for ElectronicWalletFields
 */
export const electronicWalletFieldsSchema: Schema<ElectronicWalletFields> = stringEnum(
  ElectronicWalletFields
);
