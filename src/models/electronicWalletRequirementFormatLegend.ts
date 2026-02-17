/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  array,
  expandoObject,
  lazy,
  optional,
  Schema,
  string,
} from '../schema.js';
import { Translation, translationSchema } from './translation.js';

/** Classifies the [legend format](#/rest/models/structures/electronic-wallet-requirement-format-legend) of the required information for a electronic wallet */
export interface ElectronicWalletRequirementFormatLegend {
  key?: string;
  /** Localized requirement description for display purposes */
  descriptions?: Translation[];
  [key: string]: unknown;
}

export const electronicWalletRequirementFormatLegendSchema: Schema<ElectronicWalletRequirementFormatLegend> = lazy(
  () =>
    expandoObject({
      key: ['key', optional(string())],
      descriptions: ['descriptions', optional(array(translationSchema))],
    })
);
