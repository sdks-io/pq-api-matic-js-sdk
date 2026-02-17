
# List Metadata

## Structure

`ListMetadata`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `pageNo` | `string` | Required | **Default**: `'1'` |
| `pageSize` | `string` | Required | **Default**: `'10'` |
| `pageCount` | `string` | Required | **Default**: `'1'` |
| `recordCount` | `string` | Required | - |
| `timezone` | `string` | Required | Timezone of the datetime objects in the response |
| `requestRef` | `string` | Required | - |

## Example (as JSON)

```json
{
  "pageNo": "string",
  "pageSize": "string",
  "pageCount": "string",
  "recordCount": "string",
  "timezone": "GMT",
  "requestRef": "20260207T231757Z-r1d65bb46d495mgjhC1BL1qvx400000004rg00000000c2uh"
}
```

