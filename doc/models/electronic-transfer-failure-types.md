
# Electronic Transfer Failure Types

The type of failure for a bank transfer

## Enumeration

`ElectronicTransferFailureTypes`

## Fields

| Name | Description |
|  --- | --- |
| `INCORRECTACCOUNTNUMBER` | The account number is invalid or incorrect. |
| `INVALIDSORTCODE` | The sort code or account number are invalid. |
| `ACCOUNTNOTFOUND` | No account was found with the details provided. |
| `DESTINATIONACCOUNTNUMBERINVALID` | The destination account number is invalid. |
| `BENEFICIARYACCOUNTNUMBERINVALID` | The destination account number is invalid. |
| `ACCOUNTCLOSED` | The bank account is closed. |
| `GENERALCOMPLIANCE` | GENERAL_COMPLIANCE |
| `INCORRECTROUTINGCODE` | INCORRECT_ROUTING_CODE |
| `BELOWMINABOVEMAXALLOWEDAMOUNT` | BELOW_MIN_ABOVE_MAX_ALLOWED_AMOUNT |
| `INVALIDINSUFFICIENTPAYMENTDETAILS` | INVALID_INSUFFICIENT_PAYMENT_DETAILS |
| `INVALIDBENEFICIARYNAME` | INVALID_BENEFICIARY_NAME |
| `INVALIDBENEFICIARYTAXID` | INVALID_BENEFICIARY_TAX_ID |
| `INVALIDBENEFICIARYBANKBRANCHADDRESS` | INVALID_BENEFICIARY_BANK_BRANCH_ADDRESS |
| `INVALIDBENEFICIARYADDRESS` | INVALID_BENEFICIARY_ADDRESS |
| `BANKUNABLETOAPPLY` | BANK_UNABLE_TO_APPLY |
| `BANKCODEWRONG` | BANK_CODE_WRONG |
| `OTHER` | The transfer failed and the reason will be in the EFTFAILURECOMMENT field |

## Example

```
INCORRECT_ACCOUNT_NUMBER
```

