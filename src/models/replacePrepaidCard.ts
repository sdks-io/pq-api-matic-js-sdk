/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { expandoObject, optional, Schema, string } from '../schema.js';
import {
  PrepaidCardReplacementReasons,
  prepaidCardReplacementReasonsSchema,
} from './prepaidCardReplacementReasons.js';

export interface ReplacePrepaidCard {
  /** [Package](#/rest/models/structures/prepaid-card-package) for the card being displayed, including artwork, packaging, and delivery method */
  cardPackage?: string;
  /** Reason for [prepaid card](page:resources/prepaid-cards) replacement. */
  cardReplacementReason?: PrepaidCardReplacementReasons;
  [key: string]: unknown;
}

export const replacePrepaidCardSchema: Schema<ReplacePrepaidCard> = expandoObject(
  {
    cardPackage: ['cardPackage', optional(string())],
    cardReplacementReason: [
      'cardReplacementReason',
      optional(prepaidCardReplacementReasonsSchema),
    ],
  }
);
