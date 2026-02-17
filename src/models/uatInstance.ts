/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for UatInstance
 */
export enum UatInstance {
  Uat1 = 'uat1',
  Uat2 = 'uat2',
  Uat3 = 'uat3',
  Uat4 = 'uat4',
  Uat5 = 'uat5',
}

/**
 * Schema for UatInstance
 */
export const uatInstanceSchema: Schema<UatInstance> = stringEnum(UatInstance);
