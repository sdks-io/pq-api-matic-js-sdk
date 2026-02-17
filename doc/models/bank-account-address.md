
# Bank Account Address

## Structure

`BankAccountAddress`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `address1` | `string` | Required | Address Line 1<br><br>**Constraints**: *Maximum Length*: `255` |
| `address2` | `string \| undefined` | Optional | **Constraints**: *Maximum Length*: `255` |
| `address3` | `string \| undefined` | Optional | **Constraints**: *Maximum Length*: `255` |
| `city` | `string` | Required | **Constraints**: *Maximum Length*: `50` |
| `region` | `string \| undefined` | Optional | **Constraints**: *Maximum Length*: `50` |
| `postalCode` | `string` | Required | **Constraints**: *Minimum Length*: `3`, *Maximum Length*: `50` |
| `country` | [`Countries`](../../doc/models/countries.md) | Required | Throughout the PayQuicker API, the usage of the 2-letter alpha code is used in place of the country name, e.g., for bank country or residential country.<br><br>The 2-letter codes adhere to the ISO 3166-1 spec and are listed here for convenience. |

## Example (as JSON)

```json
{
  "address1": "string",
  "address2": "string",
  "address3": "string",
  "city": "string",
  "region": "string",
  "postalCode": "nzl",
  "country": "US"
}
```

