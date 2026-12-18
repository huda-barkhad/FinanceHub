# REST v1

[OpenAPI contract](../backend/openapi.json) · Also available at /openapi.json

Send Authorization with Bearer and a provisioned workspace key. Writes use JSON.

| Method | Endpoint             | Purpose                           |
| ------ | -------------------- | --------------------------------- |
| GET    | /api/v1/transactions | Read workspace records and totals |
| POST   | /api/v1/transactions | Record transaction                |
| POST   | /api/v1/ask          | Ask with scoped sources           |
| POST   | /api/v1/vision       | Preview an image draft            |

## Create example

```json
{
  "title": "Office supplies",
  "kind": "Expense",
  "amount": "24.50",
  "category": "Office"
}
```

Invalid data returns 400, missing keys 401, restricted operations 403 and missing records 404. An unconfigured model returns 503. Health checks use GET /health.
