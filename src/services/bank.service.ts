/**
 * Bank API Service
 * Handles bank connections, bank accounts and bank transactions of a space.
 *
 * Connecting a new bank is not part of the public API because it needs a browser.
 * Transaction amounts follow the Plaid sign convention: a positive amount is money
 * leaving the account, a negative amount is money coming in.
 */

import type { ApiClient } from '../client';
import type { RequestOptions } from '../config';
import type {
  BankAccount,
  BankAccountList,
  BankAccountListQuery,
  BankAccountUpdateDto,
  BankConnection,
  BankConnectionList,
  BankSyncResult,
  BankTransaction,
  BankTransactionList,
  BankTransactionListParams,
  BankTransactionListQuery,
  BankTransactionUpdateDto,
  CreatePaymentFromTransactionDto,
  Payment,
} from '../types/api';

function spacePath(spaceId: string, ...segments: string[]): string {
  const base = `spaces/${encodeURIComponent(spaceId)}/plaid`;
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

export const create = (apiClient: ApiClient) => ({
  listConnections(
    spaceId: string,
    options?: RequestOptions
  ): Promise<BankConnectionList> {
    return apiClient.get<BankConnectionList>(spacePath(spaceId, 'items'), options);
  },

  getConnection(
    spaceId: string,
    connectionId: string,
    options?: RequestOptions
  ): Promise<BankConnection> {
    return apiClient.get<BankConnection>(
      spacePath(spaceId, 'items', connectionId),
      options
    );
  },

  /**
   * Disconnects a bank from the space. Transactions already imported are kept.
   */
  disconnectConnection(
    spaceId: string,
    connectionId: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(
      spacePath(spaceId, 'items', connectionId),
      options
    );
  },

  /**
   * Triggers a transaction sync for a bank connection and returns its counts.
   */
  syncConnection(
    spaceId: string,
    connectionId: string,
    options?: RequestOptions
  ): Promise<BankSyncResult> {
    return apiClient.post<BankSyncResult>(
      spacePath(spaceId, 'items', connectionId, 'sync'),
      null,
      options
    );
  },

  listAccounts(
    spaceId: string,
    params?: BankAccountListQuery,
    options?: RequestOptions
  ): Promise<BankAccountList> {
    return apiClient.get<BankAccountList>(spacePath(spaceId, 'accounts'), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  getAccount(
    spaceId: string,
    accountId: string,
    options?: RequestOptions
  ): Promise<BankAccount> {
    return apiClient.get<BankAccount>(
      spacePath(spaceId, 'accounts', accountId),
      options
    );
  },

  updateAccount(
    spaceId: string,
    accountId: string,
    data: BankAccountUpdateDto,
    options?: RequestOptions
  ): Promise<BankAccount> {
    return apiClient.put<BankAccount>(
      spacePath(spaceId, 'accounts', accountId),
      data,
      options
    );
  },

  listTransactions(
    spaceId: string,
    params?: BankTransactionListQuery,
    options?: RequestOptions
  ): Promise<BankTransactionList> {
    return apiClient.get<BankTransactionList>(spacePath(spaceId, 'transactions'), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  searchTransactions(
    spaceId: string,
    params: BankTransactionListParams,
    options?: RequestOptions
  ): Promise<BankTransactionList> {
    return apiClient.post<BankTransactionList>(
      spacePath(spaceId, 'transactions', 'search'),
      params,
      options
    );
  },

  getTransaction(
    spaceId: string,
    transactionId: string,
    options?: RequestOptions
  ): Promise<BankTransaction> {
    return apiClient.get<BankTransaction>(
      spacePath(spaceId, 'transactions', transactionId),
      options
    );
  },

  updateTransaction(
    spaceId: string,
    transactionId: string,
    data: BankTransactionUpdateDto,
    options?: RequestOptions
  ): Promise<BankTransaction> {
    return apiClient.put<BankTransaction>(
      spacePath(spaceId, 'transactions', transactionId),
      data,
      options
    );
  },

  /**
   * Links a transaction to a document (invoice or bill) for reconciliation.
   */
  linkTransactionToDocument(
    spaceId: string,
    transactionId: string,
    documentId: string,
    options?: RequestOptions
  ): Promise<BankTransaction> {
    return apiClient.post<BankTransaction>(
      spacePath(spaceId, 'transactions', transactionId, 'link-document'),
      null,
      {
        ...options,
        params: { documentId },
      }
    );
  },

  /**
   * Links a transaction to a company for categorization. The status does not change.
   */
  linkTransactionToCompany(
    spaceId: string,
    transactionId: string,
    companyId: string,
    options?: RequestOptions
  ): Promise<BankTransaction> {
    return apiClient.post<BankTransaction>(
      spacePath(spaceId, 'transactions', transactionId, 'link-company'),
      null,
      {
        ...options,
        params: { companyId },
      }
    );
  },

  /**
   * Removes the document and company links and resets the status.
   * Fails with 400 while a payment is linked: delete the payment first.
   */
  unlinkTransaction(
    spaceId: string,
    transactionId: string,
    options?: RequestOptions
  ): Promise<BankTransaction> {
    return apiClient.post<BankTransaction>(
      spacePath(spaceId, 'transactions', transactionId, 'unlink'),
      null,
      options
    );
  },

  ignoreTransaction(
    spaceId: string,
    transactionId: string,
    options?: RequestOptions
  ): Promise<BankTransaction> {
    return apiClient.post<BankTransaction>(
      spacePath(spaceId, 'transactions', transactionId, 'ignore'),
      null,
      options
    );
  },

  /**
   * Creates a payment from a transaction and marks the transaction as matched.
   * Pass `documentId` to allocate the payment to that document.
   */
  createPaymentFromTransaction(
    spaceId: string,
    transactionId: string,
    data: CreatePaymentFromTransactionDto = {},
    options?: RequestOptions
  ): Promise<Payment> {
    return apiClient.post<Payment>(
      spacePath(spaceId, 'transactions', transactionId, 'create-payment'),
      data,
      options
    );
  },
});
