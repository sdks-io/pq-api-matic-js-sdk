/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, optional, Schema } from '../schema.js';
import {
  ElectronicWalletFields,
  electronicWalletFieldsSchema,
} from './electronicWalletFields.js';
import {
  ElectronicWalletRequirementFormat,
  electronicWalletRequirementFormatSchema,
} from './electronicWalletRequirementFormat.js';
import {
  ElectronicWalletRequirementValidator,
  electronicWalletRequirementValidatorSchema,
} from './electronicWalletRequirementValidator.js';
import { Translation, translationSchema } from './translation.js';

/** Classifies the required [electronic wallet field](#/rest/models/structures/electronic-wallet-required-fields) objects */
export interface ElectronicWalletRequiredFields {
  /** Classifies the [format](#/rest/models/structures/electronic-wallet-requirement-format) of the required information for an electronic wallet */
  format?: ElectronicWalletRequirementFormat;
  /** Classifies electronic wallet [field types](#/rest/models/structures/electronic-wallet-fields) */
  requirement?: ElectronicWalletFields;
  /** Localized requirement description for display purposes */
  description?: Translation[];
  validators?: ElectronicWalletRequirementValidator[];
  [key: string]: unknown;
}

export const electronicWalletRequiredFieldsSchema: Schema<ElectronicWalletRequiredFields> = lazy(
  () =>
    expandoObject({
      format: ['format', optional(electronicWalletRequirementFormatSchema)],
      requirement: ['requirement', optional(electronicWalletFieldsSchema)],
      description: ['description', optional(array(translationSchema))],
      validators: [
        'validators',
        optional(array(electronicWalletRequirementValidatorSchema)),
      ],
    })
);
