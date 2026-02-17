/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  array,
  expandoObject,
  lazy,
  number,
  optional,
  Schema,
  string,
} from '../schema.js';
import { CategoryTypes, categoryTypesSchema } from './categoryTypes.js';
import { FeeDistribution, feeDistributionSchema } from './feeDistribution.js';
import { Fees, feesSchema } from './fees.js';
import { FeeSources, feeSourcesSchema } from './feeSources.js';
import { FeeValues, feeValuesSchema } from './feeValues.js';

export interface FeeConfiguration {
  /** Category types */
  category?: CategoryTypes;
  distribution?: FeeDistribution[];
  /** Fee source types */
  source?: FeeSources;
  /** Total amount of money for all transactions */
  totalAmount?: number;
  /** Total amount of money for the transaction */
  transactionAmount?: number;
  /** Fee types */
  type?: Fees;
  /** Value of the target resource */
  valueAmount?: string;
  /** Fee value types */
  valueType?: FeeValues;
  [key: string]: unknown;
}

export const feeConfigurationSchema: Schema<FeeConfiguration> = lazy(() =>
  expandoObject({
    category: ['category', optional(categoryTypesSchema)],
    distribution: ['distribution', optional(array(feeDistributionSchema))],
    source: ['source', optional(feeSourcesSchema)],
    totalAmount: ['totalAmount', optional(number())],
    transactionAmount: ['transactionAmount', optional(number())],
    type: ['type', optional(feesSchema)],
    valueAmount: ['valueAmount', optional(string())],
    valueType: ['valueType', optional(feeValuesSchema)],
  })
);
