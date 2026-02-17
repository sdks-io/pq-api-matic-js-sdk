/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { expandoObject, number, optional, Schema, string } from '../schema.js';
import {
  ExpectedDeliveryTypes,
  expectedDeliveryTypesSchema,
} from './expectedDeliveryTypes.js';

/** The delivery details of a Bank transfer with the minimum and maximum delivery in minutes or the expected delivery time. */
export interface DeliveryDetails {
  minimumDeliveryMinutes?: number;
  maximumDeliveryMinutes?: number;
  /** Transfer expected delivery types */
  expectedDelivery?: ExpectedDeliveryTypes;
  /** The time of the expected delivery. Does not include the date. */
  expectedDeliveryTime?: string;
  [key: string]: unknown;
}

export const deliveryDetailsSchema: Schema<DeliveryDetails> = expandoObject({
  minimumDeliveryMinutes: ['minimumDeliveryMinutes', optional(number())],
  maximumDeliveryMinutes: ['maximumDeliveryMinutes', optional(number())],
  expectedDelivery: ['expectedDelivery', optional(expectedDeliveryTypesSchema)],
  expectedDeliveryTime: ['expectedDeliveryTime', optional(string())],
});
