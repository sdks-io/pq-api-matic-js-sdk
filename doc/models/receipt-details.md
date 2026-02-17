
# Receipt Details

## Structure

`ReceiptDetails`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `bankAccountId` | `string \| undefined` | Optional | Bank account ID for the bank account |
| `bankAccountIdType` | [`BankAccountFields \| undefined`](../../doc/models/bank-account-fields.md) | Optional | Classifies bank account [field types](#/rest/models/structures/bank-account-fields) |
| `bankName` | `string \| undefined` | Optional | Name of the bank the account is registered to |
| `bankId` | `string \| undefined` | Optional | The bank id |
| `bankIdType` | [`BankAccountFields \| undefined`](../../doc/models/bank-account-fields.md) | Optional | Classifies bank account [field types](#/rest/models/structures/bank-account-fields) |
| `branchAddress` | `string \| undefined` | Optional | The bank branch address |
| `branchCity` | `string \| undefined` | Optional | The bank branch city |
| `branchId` | `string \| undefined` | Optional | The bank branch id |
| `branchName` | `string \| undefined` | Optional | The bank branch name |
| `branchPostalCode` | `string \| undefined` | Optional | The bank branch postal code |
| `branchPhoneNumber` | `string \| undefined` | Optional | The bank branch phone number |
| `branchRegion` | `string \| undefined` | Optional | The bank branch region |
| `beneficaryTaxId` | `string \| undefined` | Optional | The beneficiary's tax id |
| `beneficaryTaxIdType` | [`BankAccountFields \| undefined`](../../doc/models/bank-account-fields.md) | Optional | Classifies bank account [field types](#/rest/models/structures/bank-account-fields) |
| `beneficaryName` | `string \| undefined` | Optional | The name of the person chosen to inherit your account |
| `memo` | `string \| undefined` | Optional | Optional internal [memo](#/rest/models/structures/memo) not visible to the user |
| `note` | `string \| undefined` | Optional | [Optional comments](#/rest/models/structures/notes) visible to the user |
| `correlationToken` | `string \| undefined` | Optional | [Token](#/rest/models/structures/token) representing the resource |
| `cardExpiryDate` | `string \| undefined` | Optional | Date that the card will expire |
| `cardHolderName` | `string \| undefined` | Optional | Name of the card's owner |
| `cardNumber` | `string \| undefined` | Optional | Unique number on the prepaid card |
| `electronicWalletAccountNumber` | `string \| undefined` | Optional | Account number for the electronic wallet |
| `electronicWalletAccountNumberType` | [`ElectronicWalletFields \| undefined`](../../doc/models/electronic-wallet-fields.md) | Optional | Classifies electronic wallet [field types](#/rest/models/structures/electronic-wallet-fields) |
| `electronicWalletGovernmentId` | `string \| undefined` | Optional | Government ID for the electronic wallet |
| `electronicWalletGovernmentIdType` | [`ElectronicWalletFields \| undefined`](../../doc/models/electronic-wallet-fields.md) | Optional | Classifies electronic wallet [field types](#/rest/models/structures/electronic-wallet-fields) |
| `electronicWalletType` | [`ElectronicWalletTypes \| undefined`](../../doc/models/electronic-wallet-types.md) | Optional | Name of the electronic wallet |
| `mobilePhoneNumber` | `string \| undefined` | Optional | - |
| `electronicFundsTransferType` | [`ElectronicFundsTransferTypes \| undefined`](../../doc/models/electronic-funds-transfer-types.md) | Optional | The type of transfer performed |
| `electronicFundsTransferFailureType` | [`ElectronicTransferFailureTypes \| undefined`](../../doc/models/electronic-transfer-failure-types.md) | Optional | The type of failure for a bank transfer |
| `electronicTransferStatusType` | [`ElectronicTransferStatusTypes \| undefined`](../../doc/models/electronic-transfer-status-types.md) | Optional | The status of a bank transfer |

## Example (as JSON)

```json
{
  "bankAccountId": "string",
  "bankAccountIdType": "BANK_ACH_ABA",
  "bankName": "string",
  "bankId": "string",
  "bankIdType": "BANK_ACH_ABA",
  "branchAddress": "string",
  "branchCity": "string",
  "branchId": "string",
  "branchName": "string",
  "branchPostalCode": "string",
  "branchPhoneNumber": "string",
  "branchRegion": "string",
  "beneficaryTaxId": "string",
  "beneficaryTaxIdType": "BANK_ACH_ABA",
  "beneficaryName": "string",
  "memo": "string",
  "note": "string",
  "correlationToken": "string",
  "cardExpiryDate": "string",
  "cardHolderName": "string",
  "cardNumber": "483318******4628",
  "electronicWalletAccountNumber": "string",
  "electronicWalletAccountNumberType": "UNDEFINED",
  "electronicWalletGovernmentId": "string",
  "electronicWalletGovernmentIdType": "UNDEFINED",
  "electronicWalletType": "AIRTEL_MONEY",
  "mobilePhoneNumber": "string",
  "electronicFundsTransferType": "MANUAL",
  "electronicFundsTransferFailureType": "INCORRECT_ACCOUNT_NUMBER",
  "electronicTransferStatusType": "IN_PROGRESS"
}
```

