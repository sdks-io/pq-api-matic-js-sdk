/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for OAuthScopeServer
 */
export enum OAuthScopeServer {
  Readonly = 'readonly',
  Modify = 'modify',
}

/**
 * Schema for OAuthScopeServer
 */
export const oAuthScopeServerSchema: Schema<OAuthScopeServer> = stringEnum(
  OAuthScopeServer
);
