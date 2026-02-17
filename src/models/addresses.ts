/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for Addresses
 */
export enum Addresses {
  Business = 'BUSINESS',
  Mailing = 'MAILING',
  Residental = 'RESIDENTIAL',
  Undefined = 'UNDEFINED',
}

/**
 * Schema for Addresses
 */
export const addressesSchema: Schema<Addresses> = stringEnum(Addresses);
