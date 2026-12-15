# Products service

Set `PORT` and `DATABASE_URL` using `.env.example`, then install dependencies with
`npm ci`. For a new, empty MySQL database, apply the initial migration with
`npx drizzle-kit migrate` and start the service with `npm run dev`.

The initial migration creates the `products` table. If the table already exists,
reconcile its schema and migration history before applying it.

The JSON API is available at `/api/products`:

- `GET /` lists products; `GET /:id` returns one product.
- `POST /` creates a product and returns it with status 201.
- `PUT /:id` replaces a product; `DELETE /:id` deletes it. Both return 204.

For example:

```json
{"name":"Keyboard","description":"Mechanical","price":"99.99","stock":10}
```

`name`, `price`, and `stock` are required for POST and PUT; `description` is
optional and may be null. Price is a non-negative decimal string with at most
eight digits before and two digits after the decimal point. Stock is a
non-negative integer. Missing products return 404 and invalid input returns 400.

Run `npm test` for validation tests. To include CRUD integration tests, set
`TEST_DATABASE_URL` to a separate, migrated test database before running it.
