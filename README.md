# InvoiceLeaf TypeScript SDK

TypeScript SDK for the InvoiceLeaf public REST API defined in
`backend/api/src/main/resources/public/openapi.json`.

## Installation

```bash
npm install @invoiceleaf/typescript-sdk
```

## Quick Start

```ts
import { InvoiceLeafClient } from '@invoiceleaf/typescript-sdk';

const client = new InvoiceLeafClient({
  accessToken: process.env.INVOICELEAF_TOKEN,
  baseUrl: 'https://api.invoiceleaf.com/v1/',
});

const profile = await client.profiles.getCurrentUser();
const spaces = await client.spaces.list();
```

## Authentication

```ts
import { InvoiceLeafClient } from '@invoiceleaf/typescript-sdk';

const bearerClient = new InvoiceLeafClient({
  accessToken: 'your-jwt-token',
});

const apiKeyClient = new InvoiceLeafClient({
  apiKey: 'your-api-key',
});
```

## Supported Services (OpenAPI-aligned)

- `accounting`
- `barcodes`
- `categories`
- `companies`
- `documents`
- `exports`
- `invoiceSeries`
- `organizations`
- `paymentMethods`
- `profiles`
- `reminders`
- `spaces`
- `spaceMembers`
- `statistics`
- `tags`

## Model Source of Truth

All exported models are aliases of generated OpenAPI schemas from:
- [`src/types/openapi.ts`](./src/types/openapi.ts)
- [`src/types/api/index.ts`](./src/types/api/index.ts)

This keeps SDK model fields synchronized with backend API definitions.

## Regenerating OpenAPI Types

```bash
npm run generate:openapi
```
