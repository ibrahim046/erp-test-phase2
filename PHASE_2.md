
Specifically in the `createPurchaseLine` function.

The route layer (`purchase.routes.js`) only handles HTTP concerns.
All business validation logic is centralized in the service layer.

This ensures:
- Proper separation of concerns
- Maintainability
- Clear responsibility boundaries

---

## Why Server-Side Validation is Mandatory

Even though the UI filters vendors when a METAL item is selected, 
client-side validation alone is not sufficient.

Client-side logic can be bypassed (e.g., via Postman or custom API calls).

Server-side validation guarantees:
- Data integrity
- Business rule consistency
- Protection against invalid external API usage

The API returns HTTP 400 with a clear error message when the rule is violated.

---

## Architecture Decisions

The backend is structured as follows:

- `routes/` → HTTP layer
- `services/` → Business logic layer
- `data/` → In-memory seed data
- `enums/` → Domain constants (Material enum)
- `index.js` → Application bootstrap and middleware configuration

This mirrors a typical layered backend architecture like in Java 
(controller → service → domain/data).

---

## Assumptions

- Data is stored in memory as requested in the exercise.
- No persistence layer (database) is used.
- Unique constraints (partNumber, vendorCode) are assumed valid in seed data.
- Authentication is mocked for simplicity.

---

## Scalability Considerations

If extended further:

- The service layer can easily connect to a repository/DB layer.
- Validation logic can be extracted into dedicated domain validators.
- The current architecture supports clean evolution toward a real ERP backend.


## Validation Screenshots

### Login
![Login Success](./server/src/docs/postman-login.JPG)

### Valid METAL Purchase
![Valid Metal](./server/src/docs/postman-valid-metal.JPG)

### Invalid METAL Purchase (Business Rule Enforcement)
![Invalid Metal](./server/src/docs/postman-invalid-metal.JPG)
