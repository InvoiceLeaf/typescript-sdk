/**
 * Journal Entry Types
 * Double-entry accounting journal entries and periods
 * Matches JournalEntryDto.java, AccountingPeriodDto.java, etc.
 */

import { ListParams } from './common';
import { Company } from './company';

/**
 * Period status enum values
 * Matches PeriodStatus.java
 */
export type PeriodStatus = 'OPEN' | 'CLOSED' | 'LOCKED';

/**
 * Journal entry source enum values
 * Matches JournalEntrySource.java
 */
export type JournalEntrySource =
  | 'DOCUMENT'
  | 'PAYMENT'
  | 'ADJUSTMENT'
  | 'OPENING'
  | 'REVERSAL';

/**
 * Journal entry status enum values
 * Matches JournalEntryStatus.java
 */
export type JournalEntryStatus = 'DRAFT' | 'POSTED' | 'REVERSED';

/**
 * Accounting period DTO
 * Matches AccountingPeriodDto.java
 */
export interface AccountingPeriod {
  id?: string;
  userId?: string;
  lastUpdate?: number;
  created?: number;
  deleted?: boolean;
  spaceId?: string;
  name?: string;
  startDate?: string;
  endDate?: string;
  status?: PeriodStatus;
  closedAt?: number;
  closedBy?: string;
  lockedAt?: number;
  lockedBy?: string;
  // Computed fields
  entryCount?: number;
}

/**
 * Accounting period creation DTO
 * Matches AccountingPeriodCreateDto.java
 */
export interface AccountingPeriodCreateDto {
  spaceId?: string;
  name: string;
  startDate: string;
  endDate: string;
}

/**
 * Accounting period list parameters
 * Matches AccountingPeriodListParams.java
 */
export interface AccountingPeriodListParams extends ListParams {
  spaceId?: string;
  status?: PeriodStatus;
  year?: string;
  startDateFrom?: string;
  startDateTo?: string;
  endDateFrom?: string;
  endDateTo?: string;
  containsDate?: string;
}

/**
 * Accounting period list response
 * Matches AccountingPeriodList.java
 */
export interface AccountingPeriodList {
  items?: AccountingPeriod[];
  params?: AccountingPeriodListParams;
}

/**
 * Journal entry line DTO
 * Matches JournalEntryLineDto.java
 */
export interface JournalEntryLine {
  id?: number;
  accountCode?: string;
  accountName?: string;
  debitAmount?: number;
  creditAmount?: number;
  lineDescription?: string;
  companyId?: string;
  company?: Company;
  documentLineItemId?: string;
  taxRegistrationId?: string;
  // Convenience field (derived from company.name in components)
  companyName?: string;
}

/**
 * Journal entry DTO
 * Matches JournalEntryDto.java
 */
export interface JournalEntry {
  id?: string;
  userId?: string;
  lastUpdate?: number;
  created?: number;
  deleted?: boolean;
  spaceId?: string;
  documentId?: string;
  paymentId?: string;
  periodId?: string;
  period?: AccountingPeriod;
  entryDate?: string;
  postingDate?: string;
  source?: JournalEntrySource;
  description?: string;
  currency?: string;
  fxRateToBase?: number;
  status?: JournalEntryStatus;
  reversalOfId?: string;
  reversedById?: string;
  // Computed fields
  totalDebit?: number;
  totalCredit?: number;
  documentNumber?: string;
  companyName?: string;
  // Lines
  lines?: JournalEntryLine[];
}

/**
 * Posting proposal DTO
 * Preview of journal entry before posting
 * Matches PostingProposalDto.java
 */
export interface PostingProposal {
  documentId?: string;
  documentNumber?: string;
  companyName?: string;
  entryDate?: string;
  postingDate?: string;
  currency?: string;
  description?: string;
  periodId?: string;
  periodName?: string;
  lines?: JournalEntryLine[];
  canPost?: boolean;
  blockReason?: string;
}

/**
 * Journal entry list parameters
 * Matches JournalEntryListParams.java
 */
export interface JournalEntryListParams extends ListParams {
  spaceId?: string;
  documentId?: string;
  paymentId?: string;
  periodId?: string;
  startDate?: string;
  endDate?: string;
  sources?: JournalEntrySource[];
  statuses?: JournalEntryStatus[];
  currency?: string;
  accountCode?: string;
  companyId?: string;
}

/**
 * Journal entry list response
 * Matches JournalEntryList.java
 */
export interface JournalEntryList {
  items?: JournalEntry[];
  params?: JournalEntryListParams;
  totalDebit?: number;
  totalCredit?: number;
}
