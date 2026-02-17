/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { expandoObject, optional, Schema, string } from '../schema.js';
import {
  BankAccountFields,
  bankAccountFieldsSchema,
} from './bankAccountFields.js';
import {
  ElectronicFundsTransferTypes,
  electronicFundsTransferTypesSchema,
} from './electronicFundsTransferTypes.js';
import {
  ElectronicTransferFailureTypes,
  electronicTransferFailureTypesSchema,
} from './electronicTransferFailureTypes.js';
import {
  ElectronicTransferStatusTypes,
  electronicTransferStatusTypesSchema,
} from './electronicTransferStatusTypes.js';
import {
  ElectronicWalletFields,
  electronicWalletFieldsSchema,
} from './electronicWalletFields.js';
import {
  ElectronicWalletTypes,
  electronicWalletTypesSchema,
} from './electronicWalletTypes.js';

export interface ReceiptDetails {
  /** Bank account ID for the bank account */
  bankAccountId?: string;
  /** Classifies bank account [field types](#/rest/models/structures/bank-account-fields) */
  bankAccountIdType?: BankAccountFields;
  /** Name of the bank the account is registered to */
  bankName?: string;
  /** The bank id */
  bankId?: string;
  /** Classifies bank account [field types](#/rest/models/structures/bank-account-fields) */
  bankIdType?: BankAccountFields;
  /** The bank branch address */
  branchAddress?: string;
  /** The bank branch city */
  branchCity?: string;
  /** The bank branch id */
  branchId?: string;
  /** The bank branch name */
  branchName?: string;
  /** The bank branch postal code */
  branchPostalCode?: string;
  /** The bank branch phone number */
  branchPhoneNumber?: string;
  /** The bank branch region */
  branchRegion?: string;
  /** The beneficiary's tax id */
  beneficaryTaxId?: string;
  /** Classifies bank account [field types](#/rest/models/structures/bank-account-fields) */
  beneficaryTaxIdType?: BankAccountFields;
  /** The name of the person chosen to inherit your account */
  beneficaryName?: string;
  /** Optional internal [memo](#/rest/models/structures/memo) not visible to the user */
  memo?: string;
  /** [Optional comments](#/rest/models/structures/notes) visible to the user */
  note?: string;
  /** [Token](#/rest/models/structures/token) representing the resource */
  correlationToken?: string;
  /** Date that the card will expire */
  cardExpiryDate?: string;
  /** Name of the card's owner */
  cardHolderName?: string;
  /** Unique number on the prepaid card */
  cardNumber?: string;
  /** Account number for the electronic wallet */
  electronicWalletAccountNumber?: string;
  /** Classifies electronic wallet [field types](#/rest/models/structures/electronic-wallet-fields) */
  electronicWalletAccountNumberType?: ElectronicWalletFields;
  /** Government ID for the electronic wallet */
  electronicWalletGovernmentId?: string;
  /** Classifies electronic wallet [field types](#/rest/models/structures/electronic-wallet-fields) */
  electronicWalletGovernmentIdType?: ElectronicWalletFields;
  /** Name of the electronic wallet */
  electronicWalletType?: ElectronicWalletTypes;
  mobilePhoneNumber?: string;
  /** The type of transfer performed */
  electronicFundsTransferType?: ElectronicFundsTransferTypes;
  /** The type of failure for a bank transfer */
  electronicFundsTransferFailureType?: ElectronicTransferFailureTypes;
  /** The status of a bank transfer */
  electronicTransferStatusType?: ElectronicTransferStatusTypes;
  [key: string]: unknown;
}

export const receiptDetailsSchema: Schema<ReceiptDetails> = expandoObject({
  bankAccountId: ['bankAccountId', optional(string())],
  bankAccountIdType: ['bankAccountIdType', optional(bankAccountFieldsSchema)],
  bankName: ['bankName', optional(string())],
  bankId: ['bankId', optional(string())],
  bankIdType: ['bankIdType', optional(bankAccountFieldsSchema)],
  branchAddress: ['branchAddress', optional(string())],
  branchCity: ['branchCity', optional(string())],
  branchId: ['branchId', optional(string())],
  branchName: ['branchName', optional(string())],
  branchPostalCode: ['branchPostalCode', optional(string())],
  branchPhoneNumber: ['branchPhoneNumber', optional(string())],
  branchRegion: ['branchRegion', optional(string())],
  beneficaryTaxId: ['beneficaryTaxId', optional(string())],
  beneficaryTaxIdType: [
    'beneficaryTaxIdType',
    optional(bankAccountFieldsSchema),
  ],
  beneficaryName: ['beneficaryName', optional(string())],
  memo: ['memo', optional(string())],
  note: ['note', optional(string())],
  correlationToken: ['correlationToken', optional(string())],
  cardExpiryDate: ['cardExpiryDate', optional(string())],
  cardHolderName: ['cardHolderName', optional(string())],
  cardNumber: ['cardNumber', optional(string())],
  electronicWalletAccountNumber: [
    'electronicWalletAccountNumber',
    optional(string()),
  ],
  electronicWalletAccountNumberType: [
    'electronicWalletAccountNumberType',
    optional(electronicWalletFieldsSchema),
  ],
  electronicWalletGovernmentId: [
    'electronicWalletGovernmentId',
    optional(string()),
  ],
  electronicWalletGovernmentIdType: [
    'electronicWalletGovernmentIdType',
    optional(electronicWalletFieldsSchema),
  ],
  electronicWalletType: [
    'electronicWalletType',
    optional(electronicWalletTypesSchema),
  ],
  mobilePhoneNumber: ['mobilePhoneNumber', optional(string())],
  electronicFundsTransferType: [
    'electronicFundsTransferType',
    optional(electronicFundsTransferTypesSchema),
  ],
  electronicFundsTransferFailureType: [
    'electronicFundsTransferFailureType',
    optional(electronicTransferFailureTypesSchema),
  ],
  electronicTransferStatusType: [
    'electronicTransferStatusType',
    optional(electronicTransferStatusTypesSchema),
  ],
});
