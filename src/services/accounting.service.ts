/**
 * Accounting API Service
 * Handles all payment and accounting-related API operations
 */

import type { ApiClient } from '../client';
import { RequestOptions } from '../config';
import {
  Payment,
  PaymentCreateDto,
  PaymentList,
  PaymentListParams,
  PaymentUpdateDto,
  PaymentAllocation,
  AllocationCreateDto,
  AccountingPeriod,
  AccountingPeriodCreateDto,
  AccountingPeriodList,
  AccountingPeriodListParams,
  JournalEntry,
  JournalEntryList,
  JournalEntryListParams,
  PostingProposal,
  TaxRegistration,
  TaxRegistrationCreateDto,
  TaxRegistrationUpdateDto,
  TaxRegistrationList,
  TaxRegistrationListParams,
  TaxDeterminationResult,
  TrialBalanceReport,
  TrialBalanceParams,
  VATSummaryReport,
  VATSummaryParams,
  LedgerReport,
  LedgerParams,
} from '../types/api';

/**
 * Build space-scoped path for accounting/payments
 */
function spacePath(spaceId: string, ...segments: string[]): string {
  const base = `spaces/${encodeURIComponent(spaceId)}/accounting`;
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

/**
 * Accounting API service
 */
export const create = (apiClient: ApiClient) => ({
  // ========================================================================
  // PAYMENT OPERATIONS
  // ========================================================================

  /**
   * List payments in a space
   */
  listPayments(
    spaceId: string,
    params?: Partial<PaymentListParams>,
    options?: RequestOptions
  ): Promise<PaymentList> {
    return apiClient.get<PaymentList>(spacePath(spaceId, 'payments'), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  /**
   * Get a single payment by ID
   */
  getPayment(
    spaceId: string,
    paymentId: string,
    options?: RequestOptions
  ): Promise<Payment> {
    return apiClient.get<Payment>(
      spacePath(spaceId, 'payments', paymentId),
      options
    );
  },

  /**
   * Create a new payment
   */
  createPayment(
    spaceId: string,
    data: PaymentCreateDto,
    options?: RequestOptions
  ): Promise<Payment> {
    return apiClient.post<Payment>(
      spacePath(spaceId, 'payments'),
      data,
      options
    );
  },

  /**
   * Update an existing payment
   */
  updatePayment(
    spaceId: string,
    paymentId: string,
    data: PaymentUpdateDto,
    options?: RequestOptions
  ): Promise<Payment> {
    return apiClient.put<Payment>(
      spacePath(spaceId, 'payments', paymentId),
      data,
      options
    );
  },

  /**
   * Delete a payment (soft delete)
   */
  deletePayment(
    spaceId: string,
    paymentId: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(
      spacePath(spaceId, 'payments', paymentId),
      options
    );
  },

  /**
   * Search payments with advanced filters
   */
  searchPayments(
    spaceId: string,
    params: PaymentListParams,
    options?: RequestOptions
  ): Promise<PaymentList> {
    return apiClient.post<PaymentList>(
      spacePath(spaceId, 'payments', 'search'),
      params,
      options
    );
  },

  // ========================================================================
  // ALLOCATION OPERATIONS
  // ========================================================================

  /**
   * Allocate a payment to one or more documents
   */
  allocatePayment(
    spaceId: string,
    paymentId: string,
    allocations: AllocationCreateDto[],
    options?: RequestOptions
  ): Promise<Payment> {
    return apiClient.post<Payment>(
      spacePath(spaceId, 'payments', paymentId, 'allocations'),
      allocations,
      options
    );
  },

  /**
   * Remove an allocation from a payment
   */
  removeAllocation(
    spaceId: string,
    paymentId: string,
    allocationId: number,
    options?: RequestOptions
  ): Promise<Payment> {
    return apiClient.delete<Payment>(
      spacePath(
        spaceId,
        'payments',
        paymentId,
        'allocations',
        String(allocationId)
      ),
      options
    );
  },

  // ========================================================================
  // DOCUMENT PAYMENT OPERATIONS
  // ========================================================================

  /**
   * Get all payment allocations for a document
   */
  getDocumentPayments(
    spaceId: string,
    documentId: string,
    options?: RequestOptions
  ): Promise<PaymentAllocation[]> {
    return apiClient.get<PaymentAllocation[]>(
      spacePath(spaceId, 'documents', documentId, 'payments'),
      options
    );
  },

  // ========================================================================
  // ACCOUNTING PERIOD OPERATIONS
  // ========================================================================

  /**
   * List accounting periods in a space
   */
  listPeriods(
    spaceId: string,
    params?: Partial<AccountingPeriodListParams>,
    options?: RequestOptions
  ): Promise<AccountingPeriodList> {
    return apiClient.get<AccountingPeriodList>(spacePath(spaceId, 'periods'), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  /**
   * Get a single accounting period by ID
   */
  getPeriod(
    spaceId: string,
    periodId: string,
    options?: RequestOptions
  ): Promise<AccountingPeriod> {
    return apiClient.get<AccountingPeriod>(
      spacePath(spaceId, 'periods', periodId),
      options
    );
  },

  /**
   * Create a new accounting period
   */
  createPeriod(
    spaceId: string,
    data: AccountingPeriodCreateDto,
    options?: RequestOptions
  ): Promise<AccountingPeriod> {
    return apiClient.post<AccountingPeriod>(
      spacePath(spaceId, 'periods'),
      data,
      options
    );
  },

  /**
   * Close an accounting period
   */
  closePeriod(
    spaceId: string,
    periodId: string,
    options?: RequestOptions
  ): Promise<AccountingPeriod> {
    return apiClient.post<AccountingPeriod>(
      spacePath(spaceId, 'periods', periodId, 'close'),
      {},
      options
    );
  },

  /**
   * Reopen a closed accounting period
   */
  reopenPeriod(
    spaceId: string,
    periodId: string,
    options?: RequestOptions
  ): Promise<AccountingPeriod> {
    return apiClient.post<AccountingPeriod>(
      spacePath(spaceId, 'periods', periodId, 'reopen'),
      {},
      options
    );
  },

  /**
   * Lock an accounting period permanently
   */
  lockPeriod(
    spaceId: string,
    periodId: string,
    options?: RequestOptions
  ): Promise<AccountingPeriod> {
    return apiClient.post<AccountingPeriod>(
      spacePath(spaceId, 'periods', periodId, 'lock'),
      {},
      options
    );
  },

  /**
   * Delete an accounting period (only if empty)
   */
  deletePeriod(
    spaceId: string,
    periodId: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(
      spacePath(spaceId, 'periods', periodId),
      options
    );
  },

  // ========================================================================
  // JOURNAL ENTRY OPERATIONS
  // ========================================================================

  /**
   * Search journal entries with filters
   */
  searchJournalEntries(
    spaceId: string,
    params: JournalEntryListParams,
    options?: RequestOptions
  ): Promise<JournalEntryList> {
    return apiClient.post<JournalEntryList>(
      spacePath(spaceId, 'journal', 'search'),
      params,
      options
    );
  },

  /**
   * Get a single journal entry by ID
   */
  getJournalEntry(
    spaceId: string,
    entryId: string,
    options?: RequestOptions
  ): Promise<JournalEntry> {
    return apiClient.get<JournalEntry>(
      spacePath(spaceId, 'journal', entryId),
      options
    );
  },

  /**
   * Reverse a posted journal entry
   */
  reverseJournalEntry(
    spaceId: string,
    entryId: string,
    reversalDate?: string,
    options?: RequestOptions
  ): Promise<JournalEntry> {
    const params = reversalDate ? { reversalDate } : undefined;
    return apiClient.post<JournalEntry>(
      spacePath(spaceId, 'journal', entryId, 'reverse'),
      {},
      { ...options, params: params as Record<string, string> }
    );
  },

  // ========================================================================
  // DOCUMENT POSTING OPERATIONS
  // ========================================================================

  /**
   * Get posting proposal for a document
   */
  getDocumentPostingProposal(
    spaceId: string,
    documentId: string,
    options?: RequestOptions
  ): Promise<PostingProposal> {
    return apiClient.get<PostingProposal>(
      spacePath(spaceId, 'documents', documentId, 'posting-proposal'),
      options
    );
  },

  /**
   * Post a document to the journal
   */
  postDocument(
    spaceId: string,
    documentId: string,
    options?: RequestOptions
  ): Promise<JournalEntry> {
    return apiClient.post<JournalEntry>(
      spacePath(spaceId, 'documents', documentId, 'post'),
      {},
      options
    );
  },

  /**
   * Get the journal entry for a document
   */
  getDocumentJournalEntry(
    spaceId: string,
    documentId: string,
    options?: RequestOptions
  ): Promise<JournalEntry> {
    return apiClient.get<JournalEntry>(
      spacePath(spaceId, 'documents', documentId, 'journal-entry'),
      options
    );
  },

  // ========================================================================
  // PAYMENT POSTING OPERATIONS
  // ========================================================================

  /**
   * Post a payment to the journal
   */
  postPayment(
    spaceId: string,
    paymentId: string,
    options?: RequestOptions
  ): Promise<JournalEntry> {
    return apiClient.post<JournalEntry>(
      spacePath(spaceId, 'payments', paymentId, 'post'),
      {},
      options
    );
  },

  /**
   * Get the journal entry for a payment
   */
  getPaymentJournalEntry(
    spaceId: string,
    paymentId: string,
    options?: RequestOptions
  ): Promise<JournalEntry> {
    return apiClient.get<JournalEntry>(
      spacePath(spaceId, 'payments', paymentId, 'journal-entry'),
      options
    );
  },

  // ========================================================================
  // TAX REGISTRATION OPERATIONS
  // ========================================================================

  /**
   * List tax registrations for a company
   */
  listTaxRegistrations(
    spaceId: string,
    companyId: string,
    params?: Partial<TaxRegistrationListParams>,
    options?: RequestOptions
  ): Promise<TaxRegistrationList> {
    return apiClient.get<TaxRegistrationList>(
      spacePath(spaceId, 'companies', companyId, 'tax-registrations'),
      {
        ...options,
        params: params as Record<string, string | number | boolean>,
      }
    );
  },

  /**
   * Get a single tax registration by ID
   */
  getTaxRegistration(
    spaceId: string,
    companyId: string,
    registrationId: string,
    options?: RequestOptions
  ): Promise<TaxRegistration> {
    return apiClient.get<TaxRegistration>(
      spacePath(
        spaceId,
        'companies',
        companyId,
        'tax-registrations',
        registrationId
      ),
      options
    );
  },

  /**
   * Create a new tax registration
   */
  createTaxRegistration(
    spaceId: string,
    companyId: string,
    data: TaxRegistrationCreateDto,
    options?: RequestOptions
  ): Promise<TaxRegistration> {
    return apiClient.post<TaxRegistration>(
      spacePath(spaceId, 'companies', companyId, 'tax-registrations'),
      data,
      options
    );
  },

  /**
   * Update an existing tax registration
   */
  updateTaxRegistration(
    spaceId: string,
    companyId: string,
    registrationId: string,
    data: TaxRegistrationUpdateDto,
    options?: RequestOptions
  ): Promise<TaxRegistration> {
    return apiClient.put<TaxRegistration>(
      spacePath(
        spaceId,
        'companies',
        companyId,
        'tax-registrations',
        registrationId
      ),
      data,
      options
    );
  },

  /**
   * Delete a tax registration (soft delete)
   */
  deleteTaxRegistration(
    spaceId: string,
    companyId: string,
    registrationId: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(
      spacePath(
        spaceId,
        'companies',
        companyId,
        'tax-registrations',
        registrationId
      ),
      options
    );
  },

  /**
   * Search tax registrations across all companies
   */
  searchTaxRegistrations(
    spaceId: string,
    params: TaxRegistrationListParams,
    options?: RequestOptions
  ): Promise<TaxRegistrationList> {
    return apiClient.post<TaxRegistrationList>(
      spacePath(spaceId, 'tax-registrations', 'search'),
      params,
      options
    );
  },

  /**
   * Verify a tax registration (e.g., VIES check for EU VAT)
   */
  verifyTaxRegistration(
    spaceId: string,
    companyId: string,
    registrationId: string,
    options?: RequestOptions
  ): Promise<TaxRegistration> {
    return apiClient.post<TaxRegistration>(
      spacePath(
        spaceId,
        'companies',
        companyId,
        'tax-registrations',
        registrationId,
        'verify'
      ),
      {},
      options
    );
  },

  // ========================================================================
  // TAX DETERMINATION OPERATIONS
  // ========================================================================

  /**
   * Get the tax determination for a document
   */
  getDocumentTaxDetermination(
    spaceId: string,
    documentId: string,
    options?: RequestOptions
  ): Promise<TaxDeterminationResult> {
    return apiClient.get<TaxDeterminationResult>(
      spacePath(spaceId, 'documents', documentId, 'tax-determination'),
      options
    );
  },

  /**
   * Run tax determination for a document
   */
  runDocumentTaxDetermination(
    spaceId: string,
    documentId: string,
    options?: RequestOptions
  ): Promise<TaxDeterminationResult> {
    return apiClient.post<TaxDeterminationResult>(
      spacePath(spaceId, 'documents', documentId, 'tax-determination'),
      {},
      options
    );
  },

  /**
   * Override the automatic tax determination
   */
  overrideDocumentTaxDetermination(
    spaceId: string,
    documentId: string,
    taxTreatment: string,
    reason: string,
    options?: RequestOptions
  ): Promise<void> {
    return apiClient.post<void>(
      spacePath(
        spaceId,
        'documents',
        documentId,
        'tax-determination',
        'override'
      ),
      {},
      {
        ...options,
        params: { taxTreatment, reason },
      }
    );
  },

  // ========================================================================
  // REPORT OPERATIONS
  // ========================================================================

  /**
   * Generate a Trial Balance report
   */
  generateTrialBalance(
    spaceId: string,
    params: TrialBalanceParams,
    options?: RequestOptions
  ): Promise<TrialBalanceReport> {
    return apiClient.post<TrialBalanceReport>(
      spacePath(spaceId, 'reports', 'trial-balance'),
      params,
      options
    );
  },

  /**
   * Generate a VAT Summary report
   */
  generateVATSummary(
    spaceId: string,
    params: VATSummaryParams,
    options?: RequestOptions
  ): Promise<VATSummaryReport> {
    return apiClient.post<VATSummaryReport>(
      spacePath(spaceId, 'reports', 'vat-summary'),
      params,
      options
    );
  },

  /**
   * Generate a General Ledger report
   */
  generateLedger(
    spaceId: string,
    params: LedgerParams,
    options?: RequestOptions
  ): Promise<LedgerReport> {
    return apiClient.post<LedgerReport>(
      spacePath(spaceId, 'reports', 'ledger'),
      params,
      options
    );
  },
});
