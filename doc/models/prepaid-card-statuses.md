
# Prepaid Card Statuses

Current [status](#/rest/models/structures/prepaid-card-status) of the prepaid card

## Enumeration

`PrepaidCardStatuses`

## Fields

| Name | Description |
|  --- | --- |
| `ACTIVATED` | The prepaid card is active and ready to use. |
| `CLOSED` | The prepaid card is damaged and is no longer usable. |
| `CLOSEDLOSTSTOLENDAMAGED` | The prepaid card is expired and is no longer usable. |
| `COMPLIANCEHOLD` | The prepaid card has been suspended for compliance reasons. |
| `EXPIRED` | The expiration date set for the prepaid card has elapsed. The prepaid card will no longer be accepted. |
| `PENDINGACTIVATION` | The prepaid card has been created but has not yet been activated. Instantly issued cards are activated automatically.Plastic cards are activated upon delivery and require the CVV on the back of the prepaid card to complete. |
| `QUEUED` | The prepaid card is awaiting order placement and will transition to PENDING_ACTIVATION once ordered. |
| `STAGED` | TO BE DONE |
| `SUSPENDED` | The prepaid card has been suspended and may neither send nor receive funds. |

## Example

```
ACTIVATED
```

