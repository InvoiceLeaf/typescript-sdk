# InvoiceLeaf TypeScript SDK

![License](https://img.shields.io/github/license/InvoiceLeaf/typescript-sdk)
![Node](https://img.shields.io/badge/node-%3E%3D18-339933?logo=node.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-ready-3178C6?logo=typescript&logoColor=white)
![Last Commit](https://img.shields.io/github/last-commit/InvoiceLeaf/typescript-sdk)

Official TypeScript SDK for the InvoiceLeaf public REST API.

## Features

- OpenAPI-aligned request/response models
- API key and bearer-token authentication support
- Typed service clients for all public InvoiceLeaf endpoint groups
- Browser and Node.js compatible API client

## Installation

```bash
npm install @invoiceleaf/typescript-sdk
```

If you are testing directly from GitHub before npm availability:

```bash
npm install github:InvoiceLeaf/typescript-sdk
```

## Quick Start

```ts
import { InvoiceLeafClient } from '@invoiceleaf/typescript-sdk';

const client = new InvoiceLeafClient({
  accessToken: process.env.INVOICELEAF_ACCESS_TOKEN,
  baseUrl: 'https://api.invoiceleaf.com/v1/',
});

const me = await client.profiles.getCurrentUser();
const spaces = await client.spaces.list({ page: 1, limit: 20 });

console.log(me.email);
console.log(spaces.items?.length ?? 0);
```

## Authentication

```ts
import { InvoiceLeafClient } from '@invoiceleaf/typescript-sdk';

const apiKeyClient = new InvoiceLeafClient({
  apiKey: process.env.INVOICELEAF_API_KEY,
});

const tokenClient = new InvoiceLeafClient({
  accessToken: process.env.INVOICELEAF_ACCESS_TOKEN,
});
```

## Available Services

- `accounting`
- `bank`
- `barcodes`
- `billing`
- `categories`
- `companies`
- `documents`
- `exports`
- `integrations`
- `invoiceSeries`
- `invoiceTemplates`
- `organizations`
- `paymentMethods`
- `profiles`
- `reminders`
- `search`
- `spaces`
- `spaceMembers`
- `statistics`
- `tags`
- `tax`

The MFA endpoints are not covered.

## Tax Agent

List the tax obligations of a space and the filing runs that wait for approval:

```ts
const obligations = await client.tax.listObligations(spaceId);

const runs = await client.tax.listRuns(spaceId, { state: 'AWAITING_APPROVAL' });

for (const run of runs.items ?? []) {
  console.log(run.id, run.formType, run.period, run.figuresHash);
}

// Approve the figures you reviewed. The hash binds the approval to them.
await client.tax.approveRun(spaceId, runId, figuresHash);
```

## Bank

Read the connected bank accounts and reconcile their transactions. Connecting a new
bank needs a browser and is done in the web app, not through the SDK.

```ts
const accounts = await client.bank.listAccounts(spaceId);

const open = await client.bank.listTransactions(spaceId, {
  status: 'POSTED',
  startDate: '2026-01-01',
  endDate: '2026-01-31',
});

for (const tx of open.items ?? []) {
  // Positive amount: money left the account. Negative amount: money came in.
  console.log(tx.transactionDate, tx.amount, tx.currencyCode, tx.merchantName ?? tx.name);
}

await client.bank.linkTransactionToDocument(spaceId, transactionId, documentId);
const payment = await client.bank.createPaymentFromTransaction(spaceId, transactionId, {
  documentId,
});
```

## Error Handling

```ts
import { ApiError, InvoiceLeafClient } from '@invoiceleaf/typescript-sdk';

const client = new InvoiceLeafClient({ apiKey: process.env.INVOICELEAF_API_KEY });

try {
  await client.spaces.list();
} catch (error) {
  if (error instanceof ApiError) {
    console.error(error.status, error.code, error.message);
  }
}
```

## Development

```bash
npm install
npm run typecheck
npm run build
```

Regenerate OpenAPI types from the backend spec:

```bash
npm run generate:openapi
```
