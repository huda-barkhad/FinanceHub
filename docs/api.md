# FinanceHub REST API

[OpenAPI schema](../backend/openapi.json) · [Local schema](http://localhost:4000/openapi.json)

Send a bearer workspace key in the Authorization header and JSON for writes. GET /health is public.

| Method | Path | Action |
|---|---|---|
| GET | /api/v1/workspace | List records and metrics |
| POST | /api/v1/accounts | Create account |
| POST | /api/v1/entries | Create entry |
| PATCH | /api/v1/entries | Set status |
| POST | /api/v1/ask | Ask about one account |
| POST | /api/v1/vision | Draft a receipt |

## Create an account

POST /api/v1/accounts

~~~json
{
  "title": "Studio",
  "type": "Personal"
}
~~~

## Create an entry

Use the returned createdId as parentId in POST /api/v1/entries.

~~~json
{
  "title": "Office supplies",
  "kind": "Expense",
  "amount": "24.50",
  "category": "Office",
  "parentId": 1
}
~~~

## Status values

Posted · Voided

PATCH /api/v1/entries accepts id and status. Missing credentials return 401, restricted actions 403 and unknown or foreign records 404.
