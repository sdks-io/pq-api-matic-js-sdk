
# Api Error Result Error

## Structure

`ApiErrorResultError`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `severity` | `string` | Required | Error Severity |
| `error` | `string` | Required | Error Code Name |
| `code` | `number` | Required | Error Code Number |
| `message` | `string` | Required | Description of the error. |
| `referenceId` | `string` | Required | Reference ID for issue tracking. |
| `timestamp` | `string` | Required | Timestamp of when the error occurred. |
| `requestRef` | `string \| undefined` | Optional | Request reference for issue tracking. |

## Example (as JSON)

```json
{
  "severity": "string",
  "error": "string",
  "code": 50.0,
  "message": "string",
  "referenceId": "string",
  "timestamp": "string",
  "requestRef": "20260207T231757Z-r1d65bb46d495mgjhC1BL1qvx400000004rg00000000c2uh"
}
```

