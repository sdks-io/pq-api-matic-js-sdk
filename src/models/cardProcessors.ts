/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for CardProcessors
 */
export enum CardProcessors {
  FIS = 'FIS',
  FLEX = 'FLEX',
  EPS = 'EPS',
  TOKA = 'TOKA',
  QOLO = 'QOLO',
  UNDEFINED = 'UNDEFINED',
}

/**
 * Schema for CardProcessors
 */
export const cardProcessorsSchema: Schema<CardProcessors> = stringEnum(
  CardProcessors
);
