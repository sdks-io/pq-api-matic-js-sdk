/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { array, expandoObject, lazy, optional, Schema } from '../schema.js';
import {
  BankAccountFields,
  bankAccountFieldsSchema,
} from './bankAccountFields.js';
import {
  BankAccountRequirementFormat,
  bankAccountRequirementFormatSchema,
} from './bankAccountRequirementFormat.js';
import {
  BankAccountRequirementValidator,
  bankAccountRequirementValidatorSchema,
} from './bankAccountRequirementValidator.js';
import { Translation, translationSchema } from './translation.js';

/** Classifies the required [bank account field](#/rest/models/structures/bank-account-required-fields) objects */
export interface BankAccountRequiredFields {
  /** Classifies the [format](#/rest/models/structures/bank-account-requirement-format) of the required information for a bank account */
  format?: BankAccountRequirementFormat;
  /** Classifies bank account [field types](#/rest/models/structures/bank-account-fields) */
  requirement?: BankAccountFields;
  /** Localized requirement description for display purposes */
  description?: Translation[];
  validators?: BankAccountRequirementValidator[];
  [key: string]: unknown;
}

export const bankAccountRequiredFieldsSchema: Schema<BankAccountRequiredFields> = lazy(
  () =>
    expandoObject({
      format: ['format', optional(bankAccountRequirementFormatSchema)],
      requirement: ['requirement', optional(bankAccountFieldsSchema)],
      description: ['description', optional(array(translationSchema))],
      validators: [
        'validators',
        optional(array(bankAccountRequirementValidatorSchema)),
      ],
    })
);
