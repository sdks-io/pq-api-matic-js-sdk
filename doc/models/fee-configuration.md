
# Fee Configuration

## Structure

`FeeConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `category` | [`CategoryTypes \| undefined`](../../doc/models/category-types.md) | Optional | Category types |
| `distribution` | [`FeeDistribution[] \| undefined`](../../doc/models/fee-distribution.md) | Optional | - |
| `source` | [`FeeSources \| undefined`](../../doc/models/fee-sources.md) | Optional | Fee source types |
| `totalAmount` | `number \| undefined` | Optional | Total amount of money for all transactions |
| `transactionAmount` | `number \| undefined` | Optional | Total amount of money for the transaction |
| `type` | [`Fees \| undefined`](../../doc/models/fees.md) | Optional | Fee types |
| `valueAmount` | `string \| undefined` | Optional | Value of the target resource |
| `valueType` | [`FeeValues \| undefined`](../../doc/models/fee-values.md) | Optional | Fee value types |

## Example (as JSON)

```json
{
  "category": "COMPANY",
  "distribution": [
    {
      "amount": 1.02,
      "currency": "USD",
      "description": [
        {
          "language": "en-US",
          "translation": "string"
        }
      ],
      "formattedAmount": "$0.05 USD",
      "percentage": 50.0,
      "responsibility": "COMPANY",
      "responsibilitySource": "CREDIT",
      "sourceToken": "acct-3908ab5a-6ce1-474d-8b80-a63a7b147860"
    }
  ],
  "source": "TRANSACTION",
  "totalAmount": 50.0,
  "transactionAmount": 50.0,
  "type": "BANK_TRANSFER_REVERSAL_STOP_NOC",
  "valueAmount": "string",
  "valueType": "PERCENTAGE"
}
```

