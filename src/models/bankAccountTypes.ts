/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for BankAccountTypes
 */
export enum BankAccountTypes {
  Checking = 'CHECKING',
  MONEYMARKET = 'MONEY_MARKET',
  Savings = 'SAVINGS',
  Undefined = 'UNDEFINED',
}

/**
 * Schema for BankAccountTypes
 */
export const bankAccountTypesSchema: Schema<BankAccountTypes> = stringEnum(
  BankAccountTypes
);
