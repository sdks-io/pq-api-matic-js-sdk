
# User Document Requirement Item

## Structure

`UserDocumentRequirementItem`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `countryOfBirth` | `string \| undefined` | Optional | - |
| `countryOfNationality` | `string \| undefined` | Optional | - |
| `documents` | [`UserDocumentRequirementItemDocumentsItems[] \| undefined`](../../doc/models/user-document-requirement-item-documents-items.md) | Optional | - |

## Example (as JSON)

```json
{
  "countryOfBirth": "string",
  "countryOfNationality": "string",
  "documents": [
    {
      "exampleImage": "string",
      "supplementalDocuments": [
        {
          "exampleImage": "string",
          "status": "NOT_PROVIDED",
          "type": "UNDEFINED"
        }
      ],
      "metadata": [
        {
          "dataType": "string",
          "fieldType": "string",
          "name": [
            {
              "language": "string",
              "translation": "string"
            }
          ]
        }
      ],
      "status": "NOT_PROVIDED",
      "type": "UNDEFINED"
    }
  ]
}
```

