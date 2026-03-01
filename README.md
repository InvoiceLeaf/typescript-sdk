# InvoiceLeaf TypeScript SDK

TypeScript SDK for the public InvoiceLeaf API endpoints defined in `/backend`.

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

// Bearer token
const bearerClient = new InvoiceLeafClient({
  accessToken: 'your-jwt-token',
});

// API key
const apiKeyClient = new InvoiceLeafClient({
  apiKey: 'your-api-key',
});
```

## Available Resource Clients

- `accounting`
- `apiKeys`
- `barcodes`
- `categories`
- `channels`
- `companies`
- `conversations`
- `currencies`
- `dashboard`
- `devices`
- `documents`
- `exports`
- `integrations`
- `integrationInstallations`
- `integrationOAuth`
- `invoiceSeries`
- `invoiceTemplates`
- `oauth`
- `organizations`
- `paymentMethods`
- `plaid`
- `profiles`
- `reminders`
- `setup`
- `spaces`
- `spaceMembers`
- `statistics`
- `tags`
- `telegramAuth`
- `uiPlans`
- `usernames`
- `whatsApp`
