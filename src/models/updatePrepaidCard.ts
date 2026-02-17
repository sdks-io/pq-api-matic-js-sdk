/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { expandoObject, optional, Schema, string } from '../schema.js';
import {
  PrepaidCardStatuses,
  prepaidCardStatusesSchema,
} from './prepaidCardStatuses.js';

export interface UpdatePrepaidCard {
  /** [Package](#/rest/models/structures/prepaid-card-package) for the card being displayed, including artwork, packaging, and delivery method */
  cardPackage?: string;
  /** Current [status](#/rest/models/structures/prepaid-card-status) of the prepaid card */
  status?: PrepaidCardStatuses;
  [key: string]: unknown;
}

export const updatePrepaidCardSchema: Schema<UpdatePrepaidCard> = expandoObject(
  {
    cardPackage: ['cardPackage', optional(string())],
    status: ['status', optional(prepaidCardStatusesSchema)],
  }
);
