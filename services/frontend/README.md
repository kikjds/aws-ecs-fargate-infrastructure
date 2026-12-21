# Product catalog frontend

A Next.js application for displaying, creating, and editing products from the
[products service](../products/README.md). Purchasing is not yet available.

## Requirements

- Node.js 26 and npm
- A running products service and its database

## Local development

Start the [products service](../products/README.md) on port 3001, then run:

```bash
cd services/frontend
cp .env.example .env.local
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). `PRODUCTS_API` in
`.env.local` is the products service's base URL; its example value is
`http://localhost:3001`. The URL must be reachable from the frontend server.

## Other commands

```bash
npm test       # Run lint and product validation tests
npm run build  # Build for production
npm start      # Start the production build
```
