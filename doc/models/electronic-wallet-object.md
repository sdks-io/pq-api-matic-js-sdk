
# Electronic Wallet Object

Unique identifier for the [electronic wallet](#/rest/models/enumerations/electronic-wallet-types)

## Structure

`ElectronicWalletObject`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `token` | `string \| undefined` | Optional | Unique identifier representing the [destination of funds](#/rest/models/structures/destination-token)<br><br>**Default**: `'dest-631b200f-665d-4dbe-bd01-3063c9dec97d'`<br><br>**Constraints**: *Minimum Length*: `41`, *Maximum Length*: `41`, *Pattern*: `^(acct\|dest\|user)-[0-9A-Fa-f]{8}(?:-[0-9A-Fa-f]{4}){3}-[0-9A-Fa-f]{12}$` |
| `type` | [`ElectronicWalletTypes \| undefined`](../../doc/models/electronic-wallet-types.md) | Optional | Name of the electronic wallet |
| `electronicWalletCountry` | [`Countries \| undefined`](../../doc/models/countries.md) | Optional | Throughout the PayQuicker API, the usage of the 2-letter alpha code is used in place of the country name, e.g., for bank country or residential country.<br><br>The 2-letter codes adhere to the ISO 3166-1 spec and are listed here for convenience. |
| `electronicWalletCurrency` | [`Currencies \| undefined`](../../doc/models/currencies.md) | Optional | [Currency code type](#/rest/models/structures/country) for the object<br><br>**Default**: `Currencies.USD` |
| `createdOn` | `string \| undefined` | Optional | Time object was [created](#/rest/models/structures/created-on) |
| `fields` | [`ElectronicWalletField[] \| undefined`](../../doc/models/electronic-wallet-field.md) | Optional | - |
| `status` | [`ElectronicWalletStatuses \| undefined`](../../doc/models/electronic-wallet-statuses.md) | Optional | Current verification status type of the electronic wallet |
| `links` | [`HateoasSelfRef[] \| undefined`](../../doc/models/hateoas-self-ref.md) | Optional | **Constraints**: *Minimum Items*: `1`, *Maximum Items*: `10`, *Unique Items Required* |

## Example (as JSON)

```json
{
  "token": "dest-631b200f-665d-4dbe-bd01-3063c9dec97d",
  "type": "AIRTEL_MONEY",
  "electronicWalletCountry": "US",
  "electronicWalletCurrency": "USD",
  "createdOn": "02/07/2026 22:23:09",
  "fields": [
    {
      "key": "UNDEFINED",
      "value": "string"
    }
  ],
  "status": "ACTIVE",
  "links": [
    {
      "href": "string",
      "params": {
        "rel": "self"
      }
    }
  ]
}
```

