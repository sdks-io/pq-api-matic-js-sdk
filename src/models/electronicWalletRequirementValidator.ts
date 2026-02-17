/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { expandoObject, optional, Schema, string } from '../schema.js';
import { ValidatorTypes, validatorTypesSchema } from './validatorTypes.js';

/** [Validator type](#/rest/models/structures/electronic-wallet-requirement-validator) that for the required electronic wallet information. */
export interface ElectronicWalletRequirementValidator {
  /** [Validator types](#/rest/models/structures/bank-account-requirement-validator) for the required bank account information. */
  validatorType?: ValidatorTypes;
  /** Validation regular expression */
  expression: string;
  [key: string]: unknown;
}

export const electronicWalletRequirementValidatorSchema: Schema<ElectronicWalletRequirementValidator> = expandoObject(
  {
    validatorType: ['validatorType', optional(validatorTypesSchema)],
    expression: ['expression', string()],
  }
);
