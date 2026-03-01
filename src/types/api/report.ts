/**
 * Types for accounting reports.
 */

// =============================================================================
// TRIAL BALANCE
// =============================================================================

/**
 * A single line in the trial balance report.
 */
export interface TrialBalanceLine {
  accountCode: string;
  accountName: string;
  debitBalance: number;
  creditBalance: number;
  netBalance: number;
}

/**
 * Trial Balance report parameters.
 */
export interface TrialBalanceParams {
  spaceId?: string;
  asOfDate?: string;
  periodId?: string;
  currency?: string;
  includeZeroBalances?: boolean;
}

/**
 * Trial Balance report response.
 */
export interface TrialBalanceReport {
  spaceId: string;
  asOfDate?: string;
  periodId?: string;
  currency?: string;
  lines: TrialBalanceLine[];
  totalDebits: number;
  totalCredits: number;
  balanced: boolean;
  generatedAt: number;
}

// =============================================================================
// VAT SUMMARY
// =============================================================================

/**
 * A single line in the VAT summary report.
 */
export interface VATSummaryLine {
  taxRate: string;
  description: string;
  netAmount: number;
  outputVat: number;
  inputVat: number;
  netVat: number;
  transactionCount: number;
}

/**
 * VAT Summary report parameters.
 */
export interface VATSummaryParams {
  spaceId?: string;
  periodId?: string;
  startDate?: string;
  endDate?: string;
  currency?: string;
  taxRates?: string[];
  includeZeroRates?: boolean;
}

/**
 * VAT Summary report response.
 */
export interface VATSummaryReport {
  spaceId: string;
  periodId?: string;
  startDate?: string;
  endDate?: string;
  currency?: string;
  lines: VATSummaryLine[];
  totalNetAmount: number;
  totalOutputVat: number;
  totalInputVat: number;
  netVatPayable: number;
  totalTransactionCount: number;
  generatedAt: number;
}

// =============================================================================
// GENERAL LEDGER
// =============================================================================

/**
 * A single line in the general ledger report.
 */
export interface LedgerLine {
  journalEntryId: string;
  date: string;
  documentReference?: string;
  description: string;
  accountCode: string;
  accountName: string;
  debit: number;
  credit: number;
  runningBalance: number;
  documentId?: string;
  documentType?: string;
}

/**
 * General Ledger report parameters.
 */
export interface LedgerParams {
  spaceId?: string;
  accountCode?: string;
  periodId?: string;
  startDate?: string;
  endDate?: string;
  currency?: string;
  includeOpeningBalance?: boolean;
}

/**
 * General Ledger report response.
 */
export interface LedgerReport {
  spaceId: string;
  accountCode?: string;
  accountName?: string;
  startDate?: string;
  endDate?: string;
  periodId?: string;
  currency?: string;
  openingBalance: number;
  lines: LedgerLine[];
  totalDebits: number;
  totalCredits: number;
  closingBalance: number;
  transactionCount: number;
  generatedAt: number;
}

// =============================================================================
// EXPORT TYPES
// =============================================================================

/**
 * Supported report export formats.
 */
export type ReportExportFormat = 'pdf' | 'excel' | 'csv';

/**
 * Report export options.
 */
export interface ReportExportOptions {
  format: ReportExportFormat;
  includeHeaders?: boolean;
  dateFormat?: string;
  locale?: string;
}
