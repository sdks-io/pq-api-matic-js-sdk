
# Electronic Wallet Requirement Format Legend

Classifies the [legend format](#/rest/models/structures/electronic-wallet-requirement-format-legend) of the required information for a electronic wallet

## Structure

`ElectronicWalletRequirementFormatLegend`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `key` | `string \| undefined` | Optional | - |
| `descriptions` | [`Translation[] \| undefined`](../../doc/models/translation.md) | Optional | Localized requirement description for display purposes |

## Example (as JSON)

```json
{
  "key": "string",
  "descriptions": [
    {
      "language": "en-US",
      "translation": "string"
    }
  ]
}
```

