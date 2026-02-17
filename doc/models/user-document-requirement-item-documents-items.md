
# User Document Requirement Item Documents Items

## Structure

`UserDocumentRequirementItemDocumentsItems`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `exampleImage` | `string \| undefined` | Optional | Full path of the URI used for this object |
| `supplementalDocuments` | [`UserDocReqItemDocsItemsSupplementalDocsItems[] \| undefined`](../../doc/models/user-doc-req-item-docs-items-supplemental-docs-items.md) | Optional | - |
| `metadata` | [`UserDocReqItemDocsItemsMetadataItems[] \| undefined`](../../doc/models/user-doc-req-item-docs-items-metadata-items.md) | Optional | - |
| `status` | [`DocumentStatusTypes \| undefined`](../../doc/models/document-status-types.md) | Optional | Status Type of a document |
| `type` | [`DocumentTypes \| undefined`](../../doc/models/document-types.md) | Optional | Indicates the enums for KYC. |

## Example (as JSON)

```json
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
```

