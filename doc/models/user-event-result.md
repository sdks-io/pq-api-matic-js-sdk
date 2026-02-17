
# User Event Result

## Structure

`UserEventResult`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `token` | `string \| undefined` | Optional | [Token](#/rest/models/structures/token) representing the resource |
| `canBeCancelled` | `boolean \| undefined` | Optional | - |
| `eventRequirementCategoryType` | [`EventRequirementCategories \| undefined`](../../doc/models/event-requirement-categories.md) | Optional | - |
| `eventRequirementType` | [`EventRequirements \| undefined`](../../doc/models/event-requirements.md) | Optional | - |
| `eventStatus` | [`EventStatuses \| undefined`](../../doc/models/event-statuses.md) | Optional | Indicates the current verification status type of an event. |
| `eventType` | [`EventTypes \| undefined`](../../doc/models/event-types.md) | Optional | - |
| `isComplete` | `boolean \| undefined` | Optional | - |
| `userAction` | [`UserAction \| undefined`](../../doc/models/user-action.md) | Optional | - |
| `userImpact` | [`UserImpact \| undefined`](../../doc/models/user-impact.md) | Optional | - |
| `event` | [`EventCategoryTypes`](../../doc/models/event-category-types.md) | Required | The type of Registration tied to a particular event |
| `links` | [`HateoasSelfRef[] \| undefined`](../../doc/models/hateoas-self-ref.md) | Optional | **Constraints**: *Minimum Items*: `1`, *Maximum Items*: `10`, *Unique Items Required* |
| `meta` | [`MetadataItems \| undefined`](../../doc/models/metadata-items.md) | Optional | - |

## Example (as JSON)

```json
{
  "token": "string",
  "canBeCancelled": true,
  "eventRequirementCategoryType": "ACKNOWLEDGEMENT",
  "eventRequirementType": "ACH_UPGRADE_PII_DETAILS_VALIDATED",
  "eventStatus": "UNDEFINED",
  "eventType": "REQUIRED",
  "isComplete": true,
  "userAction": "NO_ACTION",
  "userImpact": "NO_IMPACT",
  "event": "WALLET_REGISTRATION",
  "links": [
    {
      "href": "string",
      "params": {
        "rel": "self"
      }
    }
  ],
  "meta": {
    "timezone": "GMT",
    "requestRef": "20260207T231757Z-r1d65bb46d495mgjhC1BL1qvx400000004rg00000000c2uh"
  }
}
```

