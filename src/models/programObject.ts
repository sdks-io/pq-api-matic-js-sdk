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
import { BankTypes, bankTypesSchema } from './bankTypes.js';
import { Currencies, currenciesSchema } from './currencies.js';
import {
  ElectronicWalletType,
  electronicWalletTypeSchema,
} from './electronicWalletType.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { ProgramTypes, programTypesSchema } from './programTypes.js';

export interface ProgramObject {
  /** Auto-generated unique identifier representing a program, prefixed with prog- */
  token: string;
  /** [Currency code type](#/rest/models/structures/country) for the object */
  currency: Currencies;
  /** Name of the bank */
  bank: BankTypes;
  electronicWallets?: ElectronicWalletType[];
  /** Indicates the type of program associated with a prepaid card */
  type: ProgramTypes;
  links?: HateoasSelfRef[];
  [key: string]: unknown;
}

export const programObjectSchema: Schema<ProgramObject> = lazy(() =>
  expandoObject({
    token: ['token', string()],
    currency: ['currency', currenciesSchema],
    bank: ['bank', bankTypesSchema],
    electronicWallets: [
      'electronicWallets',
      optional(array(electronicWalletTypeSchema)),
    ],
    type: ['type', programTypesSchema],
    links: ['links', optional(array(hateoasSelfRefSchema))],
  })
);
