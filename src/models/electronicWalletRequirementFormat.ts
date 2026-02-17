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
import {
  ElectronicWalletRequirementFormatLegend,
  electronicWalletRequirementFormatLegendSchema,
} from './electronicWalletRequirementFormatLegend.js';

/** Classifies the [format](#/rest/models/structures/electronic-wallet-requirement-format) of the required information for an electronic wallet */
export interface ElectronicWalletRequirementFormat {
  /** Example of a requirement generated from the validator(s) */
  example?: string;
  legend?: ElectronicWalletRequirementFormatLegend[];
  [key: string]: unknown;
}

export const electronicWalletRequirementFormatSchema: Schema<ElectronicWalletRequirementFormat> = lazy(
  () =>
    expandoObject({
      example: ['example', optional(string())],
      legend: [
        'legend',
        optional(array(electronicWalletRequirementFormatLegendSchema)),
      ],
    })
);
