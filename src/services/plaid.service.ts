/**
 * Plaid API Service
 * Handles all Plaid bank integration API operations
 */

import type { ApiClient } from '../client';
import { RequestOptions } from '../config';
import {
  PlaidItem,
  PlaidItemList,
  PlaidLinkToken,
  PlaidExchangeTokenDto,
  PlaidSyncResult,
  PlaidAccount,
  PlaidAccountList,
  PlaidAccountUpdateDto,
  BankTransaction,
  BankTransactionList,
  BankTransactionListParams,
  BankTransactionUpdateDto,
  CreatePaymentFromTransactionDto,
} from '../types/api';

/**
 * Build space-scoped path for Plaid endpoints
 */
function spacePath(spaceId: string, ...segments: string[]): string {
  const base = `spaces/${encodeURIComponent(spaceId)}/plaid`;
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

/**
 * Plaid API service
 */
export const create = (apiClient: ApiClient) => ({
  // ==================== Link Token Operations ====================

  /**
   * Create a Plaid Link token for new bank connection
   */
  createLinkToken(
    spaceId: string,
    language?: string,
    options?: RequestOptions
  ): Promise<PlaidLinkToken> {
    const params = language ? { language } : undefined;
    return apiClient.post<PlaidLinkToken>(
      spacePath(spaceId, 'link-token'),
      undefined,
      { ...options, params: params as Record<string, string> }
    );
  },

  /**
   * Create a Plaid Link token for updating an existing bank connection
   */
  createUpdateLinkToken(
    spaceId: string,
    itemId: string,
    options?: RequestOptions
  ): Promise<PlaidLinkToken> {
    return apiClient.post<PlaidLinkToken>(
      spacePath(spaceId, 'items', itemId, 'link-token'),
      undefined,
      options
    );
  },

  /**
   * Exchange public token for access token after Plaid Link completes
   */
  exchangeToken(
    spaceId: string,
    data: PlaidExchangeTokenDto,
    options?: RequestOptions
  ): Promise<PlaidItem> {
    return apiClient.post<PlaidItem>(
      spacePath(spaceId, 'exchange-token'),
      data,
      options
    );
  },

  // ==================== Item (Bank Connection) Operations ====================

  /**
   * List all connected bank accounts for a space
   */
  listItems(spaceId: string, options?: RequestOptions): Promise<PlaidItemList> {
    return apiClient.get<PlaidItemList>(spacePath(spaceId, 'items'), options);
  },

  /**
   * Get details of a specific bank connection
   */
  getItem(
    spaceId: string,
    itemId: string,
    options?: RequestOptions
  ): Promise<PlaidItem> {
    return apiClient.get<PlaidItem>(
      spacePath(spaceId, 'items', itemId),
      options
    );
  },

  /**
   * Disconnect a bank account
   */
  disconnectItem(
    spaceId: string,
    itemId: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(
      spacePath(spaceId, 'items', itemId),
      options
    );
  },

  /**
   * Trigger a manual transaction sync for a bank connection
   */
  syncItem(
    spaceId: string,
    itemId: string,
    options?: RequestOptions
  ): Promise<PlaidSyncResult> {
    return apiClient.post<PlaidSyncResult>(
      spacePath(spaceId, 'items', itemId, 'sync'),
      undefined,
      options
    );
  },

  // ==================== Account Operations ====================

  /**
   * List all bank accounts for a space
   */
  listAccounts(
    spaceId: string,
    itemId?: string,
    options?: RequestOptions
  ): Promise<PlaidAccountList> {
    const params = itemId ? { itemId } : undefined;
    return apiClient.get<PlaidAccountList>(spacePath(spaceId, 'accounts'), {
      ...options,
      params: params as Record<string, string>,
    });
  },

  /**
   * Get details of a specific bank account
   */
  getAccount(
    spaceId: string,
    accountId: string,
    options?: RequestOptions
  ): Promise<PlaidAccount> {
    return apiClient.get<PlaidAccount>(
      spacePath(spaceId, 'accounts', accountId),
      options
    );
  },

  /**
   * Update bank account settings
   */
  updateAccount(
    spaceId: string,
    accountId: string,
    data: PlaidAccountUpdateDto,
    options?: RequestOptions
  ): Promise<PlaidAccount> {
    return apiClient.put<PlaidAccount>(
      spacePath(spaceId, 'accounts', accountId),
      data,
      options
    );
  },

  // ==================== Transaction Operations ====================

  /**
   * List bank transactions with filtering
   */
  listTransactions(
    spaceId: string,
    params?: BankTransactionListParams,
    options?: RequestOptions
  ): Promise<BankTransactionList> {
    return apiClient.get<BankTransactionList>(
      spacePath(spaceId, 'transactions'),
      {
        ...options,
        params: params as Record<string, string | number | boolean>,
      }
    );
  },

  /**
   * Search transactions with advanced filters
   */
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

  /**
   * Get details of a specific transaction
   */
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

  /**
   * Update a transaction
   */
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
   * Link a transaction to a document
   */
  linkTransactionToDocument(
    spaceId: string,
    transactionId: string,
    documentId: string,
    options?: RequestOptions
  ): Promise<BankTransaction> {
    return apiClient.post<BankTransaction>(
      spacePath(spaceId, 'transactions', transactionId, 'link-document'),
      undefined,
      {
        ...options,
        params: { documentId } as Record<string, string>,
      }
    );
  },

  /**
   * Link a transaction to a company
   */
  linkTransactionToCompany(
    spaceId: string,
    transactionId: string,
    companyId: string,
    options?: RequestOptions
  ): Promise<BankTransaction> {
    return apiClient.post<BankTransaction>(
      spacePath(spaceId, 'transactions', transactionId, 'link-company'),
      undefined,
      {
        ...options,
        params: { companyId } as Record<string, string>,
      }
    );
  },

  /**
   * Unlink a transaction (remove all links)
   */
  unlinkTransaction(
    spaceId: string,
    transactionId: string,
    options?: RequestOptions
  ): Promise<BankTransaction> {
    return apiClient.post<BankTransaction>(
      spacePath(spaceId, 'transactions', transactionId, 'unlink'),
      undefined,
      options
    );
  },

  /**
   * Mark a transaction as ignored
   */
  ignoreTransaction(
    spaceId: string,
    transactionId: string,
    options?: RequestOptions
  ): Promise<BankTransaction> {
    return apiClient.post<BankTransaction>(
      spacePath(spaceId, 'transactions', transactionId, 'ignore'),
      undefined,
      options
    );
  },

  /**
   * Create a payment from a transaction
   */
  createPaymentFromTransaction(
    spaceId: string,
    transactionId: string,
    data: CreatePaymentFromTransactionDto,
    options?: RequestOptions
  ): Promise<void> {
    return apiClient.post<void>(
      spacePath(spaceId, 'transactions', transactionId, 'create-payment'),
      data,
      options
    );
  },
});
