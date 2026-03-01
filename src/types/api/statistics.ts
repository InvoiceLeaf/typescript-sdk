/**
 * Statistics types for the analytics dashboard.
 */

/**
 * Currency totals - aggregated statistics for a single currency.
 * Matches CurrencyTotals.java
 */
export interface CurrencyTotals {
  /** ISO 4217 currency code (e.g., "EUR", "USD") */
  currency: string;
  /** Currency symbol for display (e.g., "€", "$") */
  currencySymbol?: string;
  /** Number of documents in this currency */
  documentCount: number;
  /** Total amount (DEBIT - CREDIT, NEUTRAL excluded) */
  totalAmount: number;
  /** Net amount (before tax) */
  netAmount?: number;
  /** Tax amount */
  taxAmount?: number;
  /** Sum of DEBIT amounts (raw, not sign-adjusted) */
  debitAmount?: number;
  /** Sum of CREDIT amounts (raw, not sign-adjusted) */
  creditAmount?: number;
  /** Count of DEBIT documents */
  debitCount?: number;
  /** Count of CREDIT documents */
  creditCount?: number;
  /** Count of NEUTRAL documents */
  neutralCount?: number;
  /** Previous period total amount (for comparison) */
  previousTotalAmount?: number;
  /** Percentage change from previous period */
  changePercentage?: number;
}

/**
 * Grouped totals response - totals grouped by currency.
 */
export interface GroupedTotalsResponse {
  mode: 'grouped';
  /** Totals for each currency */
  totalsByCurrency: CurrencyTotals[];
}

/**
 * Converted totals response - all amounts converted to base currency.
 */
export interface ConvertedTotalsResponse {
  mode: 'converted';
  /** The base currency all amounts are converted to */
  baseCurrency: string;
  /** Single totals object with all amounts in base currency */
  totals: CurrencyTotals;
  /** Number of documents missing exchange rates (used rate of 1.0) */
  missingRateCount?: number;
  /** Warnings about the conversion (e.g., missing rates) */
  warnings?: string[];
}

/**
 * Discriminated union for totals response.
 * Supports both grouped-by-currency and converted-to-base-currency modes.
 */
export type TotalsResponse = GroupedTotalsResponse | ConvertedTotalsResponse;

/**
 * Type guard for grouped response.
 */
export function isGroupedResponse(
  response: TotalsResponse
): response is GroupedTotalsResponse {
  return response.mode === 'grouped';
}

/**
 * Type guard for converted response.
 */
export function isConvertedResponse(
  response: TotalsResponse
): response is ConvertedTotalsResponse {
  return response.mode === 'converted';
}

/**
 * Summary statistics for documents.
 */
export interface StatisticsSummary {
  totalAmount?: number;
  netAmount?: number;
  taxAmount?: number;
  documentCount?: number;
  // Comparison with previous/custom period (percentage change)
  totalAmountChange?: number;
  netAmountChange?: number;
  taxAmountChange?: number;
  documentCountChange?: number;
}

/**
 * Spending data for a single time period (month).
 */
export interface SpendingPeriod {
  period?: string; // YYYY-MM format
  totalAmount?: number;
  netAmount?: number;
  taxAmount?: number;
  count?: number;
}

/**
 * Spending breakdown for a single category.
 */
export interface CategorySpending {
  categoryId?: string;
  categoryName?: string;
  categoryColor?: string;
  totalAmount?: number;
  count?: number;
  percentage?: number;
}

/**
 * Spending breakdown for a single supplier.
 */
export interface SupplierSpending {
  supplierId?: string;
  supplierName?: string;
  totalAmount?: number;
  count?: number;
}

/**
 * Breakdown by economic effect (debit/credit/neutral).
 */
export interface EconomicEffectBreakdown {
  economicEffect?: string;
  totalAmount?: number;
  count?: number;
  percentage?: number;
}

/**
 * Breakdown by payment status (unpaid/partial/paid).
 */
export interface PaymentStatusBreakdown {
  paymentStatus?: string; // UNPAID, PARTIAL, PAID
  statusName?: string;
  totalAmount?: number;
  count?: number;
  percentage?: number;
}

/**
 * Recent document for statistics table.
 */
export interface RecentDocument {
  id?: string;
  invoiceId?: string;
  supplierName?: string;
  receiverName?: string;
  accountingType?: string;
  invoiceDate?: string;
  dueDate?: string;
  totalAmount?: number;
  currency?: string;
  paymentStatus?: string; // UNPAID, PARTIAL, PAID
  economicEffect?: string;
  overdue?: boolean;
}

/**
 * Complete statistics response.
 * Supports both grouped-by-currency (when baseCurrency is null)
 * and converted (when baseCurrency is set) modes.
 *
 * All chart data is keyed by currency code (e.g., "EUR", "USD").
 * In converted mode, there will be a single key matching baseCurrency.
 */
export interface Statistics {
  /** @deprecated Use totalsResponse for new implementations */
  summary?: StatisticsSummary;
  /** Response mode indicator */
  mode?: 'grouped' | 'converted';
  /** Base currency when mode is 'converted' */
  baseCurrency?: string;
  /** Totals grouped by currency (when mode is 'grouped' or not set) */
  summaryByCurrency?: CurrencyTotals[];
  /** Single totals in base currency (when mode is 'converted') */
  summaryConverted?: CurrencyTotals;
  /** Warnings from currency conversion (missing exchange rates, etc.) */
  warnings?: string[];
  /** Monthly spending data keyed by currency code */
  spendingOverTimeByCurrency?: Record<string, SpendingPeriod[]>;
  /** Category breakdown keyed by currency code */
  spendingByCategoryByCurrency?: Record<string, CategorySpending[]>;
  /** Top suppliers keyed by currency code */
  topSuppliersByCurrency?: Record<string, SupplierSpending[]>;
  /** Economic effect breakdown keyed by currency code */
  economicEffectByCurrency?: Record<string, EconomicEffectBreakdown[]>;
  /** Payment status breakdown keyed by currency code */
  paymentStatusByCurrency?: Record<string, PaymentStatusBreakdown[]>;
  /** Recent documents (already includes currency per document) */
  recentDocuments?: RecentDocument[];
}
