/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for SandboxInstance
 */
export enum SandboxInstance {
  Sandbox = 'sandbox',
  Sbx1 = 'sbx1',
  Sbx2 = 'sbx2',
  Sbx3 = 'sbx3',
  Sbx4 = 'sbx4',
  Sbx5 = 'sbx5',
  Sbx6 = 'sbx6',
  Sbx7 = 'sbx7',
  Sbx8 = 'sbx8',
  Sbx9 = 'sbx9',
  Sbx10 = 'sbx10',
  Sbx11 = 'sbx11',
}

/**
 * Schema for SandboxInstance
 */
export const sandboxInstanceSchema: Schema<SandboxInstance> = stringEnum(
  SandboxInstance
);
