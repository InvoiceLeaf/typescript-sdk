/**
 * Plaid Bank Integration Types
 * Types for Plaid bank account connection, accounts, and transactions
 * Matches PlaidItemDto.java, PlaidAccountDto.java, BankTransactionDto.java
 */

import { ListParams } from './common';
import { Company } from './company';

// ==================== PlaidItem Types ====================

/**
 * PlaidItem status values
 */
export type PlaidItemStatus =
  | 'ACTIVE'
  | 'NEEDS_REAUTH'
  | 'ERROR'
  | 'DISCONNECTED';

/**
 * Plaid Item (Bank Connection) DTO
 * Matches PlaidItemDto.java
 */
export interface PlaidItem {
  id?: string;
  userId?: string;
  spaceId?: string;
  institutionId?: string;
  institutionName?: string;
  institutionLogo?: string;
  status?: PlaidItemStatus;
  errorCode?: string;
  errorMessage?: string;
  initialSyncComplete?: boolean;
  historicalSyncComplete?: boolean;
  lastSyncAt?: number;
  consentExpiresAt?: number;
  accountCount?: number;
  accounts?: PlaidAccount[];
  lastUpdate?: number;
  created?: number;
  deleted?: boolean;
}

/**
 * Plaid Link token response
 * Matches PlaidLinkTokenDto.java
 */
export interface PlaidLinkToken {
  linkToken?: string;
  expiration?: string;
  requestId?: string;
}

/**
 * Plaid token exchange request
 * Matches PlaidExchangeTokenDto.java
 */
export interface PlaidExchangeTokenDto {
  publicToken: string;
  institutionId?: string;
  institutionName?: string;
}

/**
 * Plaid sync result
 * Matches PlaidSyncResultDto.java
 */
export interface PlaidSyncResult {
  addedCount?: number;
  modifiedCount?: number;
  removedCount?: number;
  hasMore?: boolean;
  error?: string;
  totalProcessed?: number;
  success?: boolean;
}

/**
 * PlaidItem list response
 * Matches PlaidItemList.java
 */
export interface PlaidItemList {
  items?: PlaidItem[];
  params?: ListParams;
}

// ==================== PlaidAccount Types ====================

/**
 * Plaid Account type values
 */
export type PlaidAccountType =
  | 'depository'
  | 'credit'
  | 'loan'
  | 'investment'
  | 'other';

/**
 * Plaid Account DTO
 * Matches PlaidAccountDto.java
 */
export interface PlaidAccount {
  id?: string;
  userId?: string;
  plaidItemId?: string;
  spaceId?: string;
  name?: string;
  officialName?: string;
  mask?: string;
  type?: PlaidAccountType;
  subtype?: string;
  currencyCode?: string;
  balanceAvailable?: number;
  balanceCurrent?: number;
  balanceLimit?: number;
  balanceLastUpdatedAt?: number;
  syncEnabled?: boolean;
  linkedPaymentMethodId?: string;
  displayName?: string;
  institutionName?: string;
  lastUpdate?: number;
  created?: number;
  deleted?: boolean;
}

/**
 * Plaid Account update DTO
 * Matches PlaidAccountUpdateDto.java
 */
export interface PlaidAccountUpdateDto {
  syncEnabled?: boolean;
}

/**
 * PlaidAccount list response
 * Matches PlaidAccountList.java
 */
export interface PlaidAccountList {
  items?: PlaidAccount[];
  params?: ListParams;
}

// ==================== BankTransaction Types ====================

/**
 * Bank Transaction status values
 */
export type BankTransactionStatus =
  | 'PENDING'
  | 'POSTED'
  | 'MATCHED'
  | 'IGNORED';

/**
 * Bank Transaction match types
 */
export type BankTransactionMatchType =
  | 'MANUAL'
  | 'AUTO_REFERENCE'
  | 'AUTO_MERCHANT'
  | 'AUTO_AMOUNT';

/**
 * Bank Transaction DTO
 * Matches BankTransactionDto.java
 */
export interface BankTransaction {
  id?: string;
  userId?: string;
  spaceId?: string;
  plaidAccountId?: string;
  transactionDate?: string;
  authorizedDate?: string;
  amount?: number;
  currencyCode?: string;
  name?: string;
  merchantName?: string;
  pending?: boolean;
  categories?: string[];
  personalFinanceCategory?: string;
  paymentChannel?: string;
  locationCity?: string;
  locationRegion?: string;
  locationCountry?: string;
  status?: BankTransactionStatus;
  linkedPaymentId?: string;
  linkedDocumentId?: string;
  linkedCompanyId?: string;
  matchType?: BankTransactionMatchType;
  matchConfidence?: number;
  notes?: string;
  account?: PlaidAccount;
  linkedCompany?: Company;
  lastUpdate?: number;
  created?: number;
  deleted?: boolean;
}

/**
 * Bank Transaction update DTO
 * Matches BankTransactionUpdateDto.java
 */
export interface BankTransactionUpdateDto {
  status?: BankTransactionStatus;
  linkedDocumentId?: string;
  linkedCompanyId?: string;
  notes?: string;
}

/**
 * Bank Transaction list parameters
 * Matches BankTransactionListParams.java
 */
export interface BankTransactionListParams extends ListParams {
  spaceId?: string;
  plaidAccountId?: string;
  status?: BankTransactionStatus;
  startDate?: string;
  endDate?: string;
  searchTerm?: string;
}

/**
 * Bank Transaction list response
 * Matches BankTransactionList.java
 */
export interface BankTransactionList {
  items?: BankTransaction[];
  params?: BankTransactionListParams;
  totalCount?: number;
  unmatchedCount?: number;
  matchedCount?: number;
  ignoredCount?: number;
}

/**
 * Create Payment from Transaction DTO
 * Matches CreatePaymentFromTransactionDto.java
 */
export interface CreatePaymentFromTransactionDto {
  documentId?: string;
  paymentMethodId?: string;
  notes?: string;
}

// ==================== Plaid Link Metadata ====================

/**
 * Plaid Link onSuccess metadata
 * From react-plaid-link
 */
export interface PlaidLinkMetadata {
  institution?: {
    institution_id: string;
    name: string;
  };
  accounts?: Array<{
    id: string;
    name: string;
    mask: string;
    type: string;
    subtype: string;
  }>;
  link_session_id?: string;
}
