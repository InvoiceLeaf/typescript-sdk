/**
 * Document Types
 * Invoice/receipt documents following EN 16931 standard
 * Matches DocumentDto.java, DocumentCreateDto.java, DocumentUpdateDto.java
 */

import { ListParams } from './common';
import type { Category } from './category';
import type { Company } from './company';
import type { Currency } from './currency';
import type { PaymentMethod } from './payment-method';
import type { Space } from './space';
import type { Tag } from './tag';
import type { Member } from './space-member';
import type { InvoiceSeries } from './invoice-series';
import type {
  TaxSystem,
  TaxTreatment,
  TaxDeterminationStatus,
  VatLiability,
  TaxRole,
  RateSource,
} from './tax-registration';

/**
 * Economic effect of a document (accounting impact)
 * DEBIT = Creates/increases a financial obligation
 * CREDIT = Reduces an existing obligation
 * NEUTRAL = Informational only, no financial effect
 */
export type EconomicEffect = 'DEBIT' | 'CREDIT' | 'NEUTRAL';

/**
 * Legal classification of an invoice
 */
export type LegalKind =
  | 'STANDARD'
  | 'ADVANCE'
  | 'PARTIAL'
  | 'FINAL'
  | 'CORRECTION'
  | 'CANCELLATION'
  | 'CREDIT_NOTE'
  | 'DEBIT_NOTE'
  | 'SELF_BILLED';

/**
 * What is being invoiced
 */
export type SupplyType =
  | 'GOODS'
  | 'SERVICES'
  | 'LICENSE'
  | 'RENTAL'
  | 'SUBSCRIPTION'
  | 'MIXED';

/**
 * Document lifecycle state
 */
export type DocumentStatus =
  | 'DRAFT'
  | 'ISSUED'
  | 'SENT'
  | 'CANCELLED'
  | 'DISPUTED';

/**
 * Payment status for a document (whether the invoice has been paid)
 */
export type DocumentPaymentStatus = 'UNPAID' | 'PARTIAL' | 'PAID';

/**
 * Accounting classification of a document
 * PAYABLE = AP (incoming invoice, you owe supplier/expense)
 * RECEIVABLE = AR (outgoing invoice, customer owes you/income)
 * UNKNOWN = AI could not determine, excluded from calculations
 */
export type AccountingType = 'PAYABLE' | 'RECEIVABLE' | 'UNKNOWN';

/**
 * Document line item (EN 16931 BG-25)
 * Matches DocumentLineItemDto.java
 */
export interface DocumentLineItem {
  name?: string;
  lineIdentifier?: string;
  itemSellerIdentifier?: string;
  unitCode?: string;
  quantity?: number;
  taxPercentage?: number;
  unitAmount?: number;
  netAmount?: number;
  taxAmount?: number;
  totalAmount?: number;
  lineDiscount?: number;
  lineDiscountReason?: string;
}

/**
 * Document tax item (EN 16931 BG-23)
 * Matches DocumentTaxItemDto.java
 */
export interface DocumentTaxItem {
  name?: string;
  taxPercentage?: number;
  netAmount?: number;
  taxAmount?: number;
  totalTax?: number;
  // Tax determination fields
  taxRole?: TaxRole;
  taxJurisdictionId?: string;
  rateSource?: RateSource;
}

/**
 * Document barcode
 * Matches DocumentBarcodeDto.java
 */
export interface DocumentBarcode {
  code?: number;
  type?: string;
  rawCode?: string;
}

/**
 * Document DTO - Main invoice/receipt entity
 * Following EN 16931 electronic invoice standard
 * Matches DocumentDto.java
 */
export interface Document {
  id?: string;
  userId?: string;
  lastUpdate?: number;
  created?: number;
  deleted?: boolean;
  duplicateOfId?: string;
  space?: Space;
  category?: Category;
  tags?: Tag[];
  member?: Member;
  description?: string;
  supplier?: Company;
  receiver?: Company;
  invoiceSeries?: InvoiceSeries;
  invoiceId?: string;
  invoiceDate?: string;
  currency?: Currency;
  dueDate?: string;
  invoiceTypeCode?: string;
  buyerReference?: string;
  purchaseOrderReference?: string;
  paymentTerms?: string;
  deliveryDate?: string;
  invoicePeriodStart?: string;
  invoicePeriodEnd?: string;
  precedingInvoiceReference?: string;
  netAmount?: number;
  taxAmount?: number;
  subtotalAmount?: number;
  totalAmount?: number;
  discount?: number;
  tip?: number;
  // Additional monetary fields (EN 16931)
  chargesAmount?: number; // BT-108: Shipping, handling fees
  prepaidAmount?: number; // BT-113: Already paid amount
  amountDue?: number; // BT-115: Remaining balance
  roundingAmount?: number; // BT-114: Cash rounding adjustment
  // Classification fields
  economicEffect?: EconomicEffect;
  legalKind?: LegalKind;
  supplyType?: SupplyType;
  documentStatus?: DocumentStatus;
  accountingType?: AccountingType;
  referencedDocumentId?: string; // For corrections/credit notes
  fileName?: string;
  fileSource?: string;
  uploadSource?: string;
  completionRate?: number;
  processed?: boolean;
  approved?: boolean;
  errorType?: number;
  errorMessage?: string;
  log?: string;
  next?: string;
  previous?: string;
  displayName?: string;
  paymentDate?: string;
  paymentMethod?: PaymentMethod;
  paymentStatus?: DocumentPaymentStatus;
  // Tax determination fields
  taxTreatment?: TaxTreatment;
  taxSystem?: TaxSystem;
  taxCountry?: string;
  taxRegion?: string;
  vatLiability?: VatLiability;
  taxExemptionReason?: string;
  taxDeterminationTrace?: string;
  taxDeterminationStatus?: TaxDeterminationStatus;
  // Line items and related
  lineItems?: DocumentLineItem[];
  taxItems?: DocumentTaxItem[];
  barcodes?: DocumentBarcode[];
}

/**
 * Document creation DTO
 * Matches DocumentCreateDto.java
 */
export interface DocumentCreateDto {
  spaceId?: string;
  description?: string;
  categoryId?: string;
  tagIds?: string[];
  supplierId?: string;
  receiverId?: string;
  invoiceSeriesId?: string;
  invoiceId?: string;
  invoiceDate?: string;
  currency?: string;
  dueDate?: string;
  invoiceTypeCode?: string;
  buyerReference?: string;
  purchaseOrderReference?: string;
  paymentTerms?: string;
  deliveryDate?: string;
  invoicePeriodStart?: string;
  invoicePeriodEnd?: string;
  precedingInvoiceReference?: string;
  netAmount?: number;
  taxAmount?: number;
  subtotalAmount?: number;
  totalAmount?: number;
  discount?: number;
  tip?: number;
  // Additional monetary fields (EN 16931)
  chargesAmount?: number;
  prepaidAmount?: number;
  amountDue?: number;
  roundingAmount?: number;
  // Classification fields
  supplyType?: SupplyType;
  documentStatus?: DocumentStatus;
  accountingType?: AccountingType;
  referencedDocumentId?: string;
  fileName?: string;
  fileSource?: string;
  uploadSource?: string;
  processed?: boolean;
  approved?: boolean;
  displayName?: string;
  paymentDate?: string;
  paymentMethodId?: string;
  paymentStatus?: DocumentPaymentStatus;
  lineItems?: DocumentLineItem[];
  taxItems?: DocumentTaxItem[];
  barcodes?: DocumentBarcode[];
}

/**
 * Document update DTO
 * Matches DocumentUpdateDto.java
 */
export interface DocumentUpdateDto {
  description?: string;
  categoryId?: string;
  tagIds?: string[];
  supplierId?: string;
  receiverId?: string;
  invoiceSeriesId?: string;
  invoiceId?: string;
  invoiceDate?: string;
  currency?: string;
  dueDate?: string;
  invoiceTypeCode?: string;
  buyerReference?: string;
  purchaseOrderReference?: string;
  paymentTerms?: string;
  deliveryDate?: string;
  invoicePeriodStart?: string;
  invoicePeriodEnd?: string;
  precedingInvoiceReference?: string;
  netAmount?: number;
  taxAmount?: number;
  subtotalAmount?: number;
  totalAmount?: number;
  discount?: number;
  tip?: number;
  // Additional monetary fields (EN 16931)
  chargesAmount?: number;
  prepaidAmount?: number;
  amountDue?: number;
  roundingAmount?: number;
  // Classification fields
  supplyType?: SupplyType;
  documentStatus?: DocumentStatus;
  accountingType?: AccountingType;
  referencedDocumentId?: string;
  processed?: boolean;
  approved?: boolean;
  deleted?: boolean;
  lineItems?: DocumentLineItem[];
  taxItems?: DocumentTaxItem[];
  barcodes?: DocumentBarcode[];
  displayName?: string;
  paymentDate?: string;
  paymentMethodId?: string;
  paymentStatus?: DocumentPaymentStatus;
  duplicateOfId?: string;
}

/**
 * Document list parameters (search/filter)
 * Matches DocumentListParams.java
 */
export interface DocumentListParams extends ListParams {
  startDate?: string;
  endDate?: string;
  dateType?: string;
  spaceId?: string;
  categoryId?: string;
  currency?: string;
  spaceIds?: string[];
  tagIds?: string[];
  categoryIds?: string[];
  userIds?: string[];
  includedIds?: string[];
  excludedIds?: string[];
  // Classification filters (all arrays for multi-select)
  invoiceTypeCodes?: string[];
  economicEffects?: EconomicEffect[];
  legalKinds?: LegalKind[];
  supplyTypes?: SupplyType[];
  documentStatuses?: DocumentStatus[];
  accountingTypes?: AccountingType[];
  paymentStatuses?: DocumentPaymentStatus[];
  // Comparison period (for statistics)
  enableComparison?: boolean;
  compareStartDate?: string;
  compareEndDate?: string;
  /** Base currency for converted totals. If null/undefined, totals are grouped by currency. */
  baseCurrency?: string | null;
}

/**
 * Document list response
 * Matches DocumentList.java
 */
export interface DocumentList {
  items?: Document[];
  params?: ListParams;
  /** Currency-grouped totals with sign-adjusted amounts */
  totalsByCurrency?: import('./statistics').CurrencyTotals[];
  /** Total document count in the space (unfiltered) - used to detect empty space vs empty search */
  spaceTotalCount?: number;
}

/**
 * Document upload response
 * Response from single file upload endpoint
 */
export interface DocumentUploadResponse {
  document?: Document;
  success?: boolean;
  message?: string;
}

/**
 * Bulk upload response
 * Response from multi-file upload endpoint
 */
export interface BulkUploadResponse {
  documents?: Document[];
  success?: boolean;
  total?: number;
  processed?: number;
  failed?: number;
  errors?: string[];
}

/**
 * Document statistics summary
 */
export interface DocumentSummary {
  total?: number;
  processed?: number;
  pending?: number;
  approved?: number;
  totalAmount?: number;
  taxAmount?: number;
}
