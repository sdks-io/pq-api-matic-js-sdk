/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for Languages
 */
export enum Languages {
  CsCZ = 'cs-CZ',
  DeDE = 'de-DE',
  EnGB = 'en-GB',
  EnUS = 'en-US',
  EsES = 'es-ES',
  EsMX = 'es-MX',
  FrCA = 'fr-CA',
  FrFR = 'fr-FR',
  ItIT = 'it-IT',
  JaJP = 'ja-JP',
  KoKR = 'ko-KR',
  NlNL = 'nl-NL',
  PlPL = 'pl-PL',
  PtBR = 'pt-BR',
  PtPT = 'pt-PT',
  RuRU = 'ru-RU',
  ZhHans = 'zh-Hans',
  ZhHant = 'zh-Hant',
}

/**
 * Schema for Languages
 */
export const languagesSchema: Schema<Languages> = stringEnum(Languages);
