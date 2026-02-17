/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { expandoObject, Schema, string } from '../schema.js';
import {
  ElectronicWalletFields,
  electronicWalletFieldsSchema,
} from './electronicWalletFields.js';

/** 1...N required [fields](#/rest/models/structures/key-value-pair-electronic-wallet-field-types-string) as determined by call to get requirements */
export interface ElectronicWalletField {
  /** Classifies electronic wallet [field types](#/rest/models/structures/electronic-wallet-fields) */
  key: ElectronicWalletFields;
  value: string;
  [key: string]: unknown;
}

export const electronicWalletFieldSchema: Schema<ElectronicWalletField> = expandoObject(
  { key: ['key', electronicWalletFieldsSchema], value: ['value', string()] }
);
