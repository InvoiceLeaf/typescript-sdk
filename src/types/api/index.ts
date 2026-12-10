import type { components, operations, paths } from '../openapi';

export type OpenApiComponents = components;
export type OpenApiPaths = paths;
export type OpenApiOperations = operations;

// Common
export type ListParams = components['schemas']['ListParams'];
export type FileResponse = components['schemas']['FileResponse'];

// Query parameters of GET list operations
type QueryOf<P extends keyof paths> = NonNullable<
  NonNullable<paths[P]['get']>['parameters']['query']
>;
export type ListQuery = QueryOf<'/v1/spaces/{spaceId}/documents'>;

// Bank
export type BankConnection = components['schemas']['PlaidItemDto'];
export type BankConnectionList = components['schemas']['PlaidItemList'];
export type BankAccount = components['schemas']['PlaidAccountDto'];
export type BankAccountList = components['schemas']['PlaidAccountList'];
export type BankAccountListQuery = QueryOf<'/v1/spaces/{spaceId}/plaid/accounts'>;
export type BankAccountUpdateDto = components['schemas']['PlaidAccountUpdateDto'];
export type BankSyncResult = components['schemas']['PlaidSyncResultDto'];
export type BankTransaction = components['schemas']['BankTransactionDto'];
export type BankTransactionList = components['schemas']['BankTransactionList'];
export type BankTransactionListParams = components['schemas']['BankTransactionListParams'];
export type BankTransactionListQuery = QueryOf<'/v1/spaces/{spaceId}/plaid/transactions'>;
export type BankTransactionUpdateDto = components['schemas']['BankTransactionUpdateDto'];
export type BankTransactionStatus = 'PENDING' | 'POSTED' | 'MATCHED' | 'IGNORED';
export type CreatePaymentFromTransactionDto =
  components['schemas']['CreatePaymentFromTransactionDto'];

// Barcode
export type DocumentBarcode = components['schemas']['DocumentBarcodeDto'];

// Billing
export type BillingPlan = components['schemas']['BillingPlanDto'];
export type BillingPlans = components['schemas']['BillingPlansDto'];
export type CheckoutSessionRequestDto = components['schemas']['CheckoutSessionRequestDto'];
export type CheckoutSession = components['schemas']['CheckoutSessionDto'];
export type CheckoutCompleteDto = components['schemas']['CheckoutCompleteDto'];
export type PortalSession = components['schemas']['PortalSessionDto'];

// Category
export type Category = components['schemas']['CategoryDto'];
export type CategoryCreateDto = components['schemas']['CategoryCreateDto'];
export type CategoryUpdateDto = components['schemas']['CategoryUpdateDto'];
export type CategoryList = components['schemas']['CategoryList'];
export type CategoryListParams = components['schemas']['CategoryListParams'];

// Company
export type Company = components['schemas']['CompanyDto'];
export type CompanyList = components['schemas']['CompanyList'];
export type CompanyListParams = components['schemas']['CompanyListParams'];

// Document
export type Document = components['schemas']['DocumentDto'];
export type DocumentCreateDto = components['schemas']['DocumentCreateDto'];
export type DocumentUpdateDto = components['schemas']['DocumentUpdateDto'];
/** 409 body when a change to a locked document (GoBD Festschreibung) is refused */
export type DocumentLockedResponse = components['schemas']['DocumentLockedResponse'];
export type DocumentList = components['schemas']['DocumentList'];
export type DocumentListParams = components['schemas']['DocumentListParams'];
export type DocumentUploadResponse = components['schemas']['DocumentUploadResponseDto'];
export type BulkUploadResponse = components['schemas']['BulkUploadResponse'];

// Export
export type Export = components['schemas']['ExportDto'];
/**
 * `format` is `xls` (default), `csv`, `zip` or `gdpdu`; `pdf` is refused with
 * 400. `invoiceTypeCodes` limits the export to documents with those UNTDID 1001
 * invoice type codes, such as `380` (invoice) or `381` (credit note).
 */
export type ExportCreateDto = components['schemas']['ExportCreateDto'];
export type ExportList = components['schemas']['ExportList'];
export type ExportListParams = components['schemas']['ExportListParams'];

// Invoice Series
export type InvoiceSeries = components['schemas']['InvoiceSeriesDto'];
export type InvoiceSeriesCreateDto = components['schemas']['InvoiceSeriesCreateDto'];
export type InvoiceSeriesUpdateDto = components['schemas']['InvoiceSeriesUpdateDto'];
export type InvoiceSeriesList = components['schemas']['InvoiceSeriesList'];
export type InvoiceSeriesListParams = components['schemas']['InvoiceSeriesListParams'];
export type InvoiceSeriesListQuery = QueryOf<'/v1/spaces/{spaceId}/invoice-series'>;
export type InvoiceNumberPreview = components['schemas']['InvoiceNumberPreviewDto'];

// Invoice Template
export type InvoiceTemplate = components['schemas']['InvoiceTemplateDto'];
export type InvoiceTemplateCreateDto = components['schemas']['InvoiceTemplateCreateDto'];
export type InvoiceTemplateUpdateDto = components['schemas']['InvoiceTemplateUpdateDto'];
export type InvoiceTemplatePopulated = components['schemas']['InvoiceTemplatePopulatedDto'];
export type InvoiceTemplateListQuery = QueryOf<'/v1/spaces/{spaceId}/invoice-templates'>;

// Organization
export type Organization = components['schemas']['OrganizationDto'];
export type OrganizationCreateDto = components['schemas']['OrganizationCreateDto'];
export type OrganizationUpdateDto = components['schemas']['OrganizationUpdateDto'];
export type OrganizationList = components['schemas']['OrganizationList'];
export type OrganizationMember = components['schemas']['OrganizationMemberDto'];
export type OrganizationMemberCreateDto = components['schemas']['OrganizationMemberCreateDto'];
export type OrganizationMemberUpdateDto = components['schemas']['OrganizationMemberUpdateDto'];
export type OrganizationMemberList = components['schemas']['OrganizationMemberList'];
export type StripePayment = components['schemas']['StripePaymentDto'];
export type StripePaymentList = components['schemas']['StripePaymentList'];

// Payment Method
export type PaymentMethod = components['schemas']['PaymentMethodDto'];
export type PaymentMethodCreateDto = components['schemas']['PaymentMethodCreateDto'];
export type PaymentMethodUpdateDto = components['schemas']['PaymentMethodUpdateDto'];
export type PaymentMethodList = components['schemas']['PaymentMethodList'];
export type PaymentMethodListParams = components['schemas']['PaymentMethodListParams'];

// Profile
export type PublicProfile = components['schemas']['PublicProfileDto'];

// Reminder
export type Reminder = components['schemas']['ReminderDto'];
export type ReminderCreateDto = components['schemas']['ReminderCreateDto'];
export type ReminderUpdateDto = components['schemas']['ReminderUpdateDto'];
export type ReminderList = components['schemas']['ReminderList'];
export type ReminderListParams = components['schemas']['ReminderListParams'];
export type ReminderListQuery = QueryOf<'/v1/spaces/{spaceId}/reminders'>;

// Search
export type SearchResult = components['schemas']['SearchResultDto'];
export type SearchDocumentHit = components['schemas']['SearchDocumentHitDto'];
/** `countryIso` is the ISO 3166-1 alpha-2 code, for a country name in the reader's language */
export type SearchCompanyHit = components['schemas']['SearchCompanyHitDto'];

// Space
export type Space = components['schemas']['SpaceDto'];
export type SpaceCreateDto = components['schemas']['SpaceCreateDto'];
export type SpaceUpdateDto = components['schemas']['SpaceUpdateDto'];
export type SpaceList = components['schemas']['SpaceList'];
export type SpaceListParams = components['schemas']['SpaceListParams'];
export type SpaceListQuery = QueryOf<'/v1/spaces'>;

// Space members
export type MemberList = components['schemas']['MemberList'];
export type SpaceMember = components['schemas']['SpaceMemberDto'];
export type SpaceMemberCreateDto = components['schemas']['SpaceMemberCreateDto'];
export type SpaceMemberUpdateDto = components['schemas']['SpaceMemberUpdateDto'];
export type SpaceMemberList = components['schemas']['SpaceMemberList'];
export type SpaceMemberListParams = components['schemas']['SpaceMemberListParams'];
export type SpaceMemberListQuery = QueryOf<'/v1/spaces/{spaceId}/members'>;

// Statistics
export type Statistics = components['schemas']['Statistics'];

// Tax Agent
export type TaxObligation = components['schemas']['TaxObligationDto'];
export type TaxObligationCreateDto = components['schemas']['TaxObligationCreateDto'];
export type TaxObligationUpdateDto = components['schemas']['TaxObligationUpdateDto'];
export type TaxObligationList = components['schemas']['TaxObligationList'];
export type TaxFilingRun = components['schemas']['TaxFilingRunDto'];
export type TaxFilingRunList = components['schemas']['TaxFilingRunList'];
export type TaxFilingRunListQuery = QueryOf<'/v1/spaces/{spaceId}/tax/runs'>;

// Tags
export type Tag = components['schemas']['TagDto'];
export type TagCreateDto = components['schemas']['TagCreateDto'];
export type TagUpdateDto = components['schemas']['TagUpdateDto'];
export type TagList = components['schemas']['TagList'];
export type TagListParams = components['schemas']['TagListParams'];

// Accounting
/** `direction` is `INCOMING` (a customer paid you) or `OUTGOING` (you paid a supplier) */
export type Payment = components['schemas']['PaymentDto'];
export type PaymentCreateDto = components['schemas']['PaymentCreateDto'];
export type PaymentUpdateDto = components['schemas']['PaymentUpdateDto'];
/**
 * `totalsByCurrency` sums every matching payment (all pages), one entry per
 * currency. `totalAmount`, `totalAllocated` and `totalUnallocated` are only set
 * when the payments are in a single currency.
 */
export type PaymentList = components['schemas']['PaymentList'];
export type PaymentCurrencyTotals = components['schemas']['PaymentCurrencyTotals'];
export type PaymentListParams = components['schemas']['PaymentListParams'];
export type PaymentAllocation = components['schemas']['PaymentAllocationDto'];
export type AllocationCreateDto = components['schemas']['AllocationCreateDto'];

export type AccountingPeriod = components['schemas']['AccountingPeriodDto'];
export type AccountingPeriodCreateDto = components['schemas']['AccountingPeriodCreateDto'];
export type AccountingPeriodList = components['schemas']['AccountingPeriodList'];
export type AccountingPeriodListParams = components['schemas']['AccountingPeriodListParams'];
export type AccountingPeriodListQuery = QueryOf<'/v1/spaces/{spaceId}/accounting/periods'>;

export type JournalEntry = components['schemas']['JournalEntryDto'];
export type JournalEntryList = components['schemas']['JournalEntryList'];
export type JournalEntryListParams = components['schemas']['JournalEntryListParams'];
export type PostingProposal = components['schemas']['PostingProposalDto'];

export type TaxRegistration = components['schemas']['TaxRegistrationDto'];
export type TaxRegistrationCreateDto = components['schemas']['TaxRegistrationCreateDto'];
export type TaxRegistrationUpdateDto = components['schemas']['TaxRegistrationUpdateDto'];
export type TaxRegistrationList = components['schemas']['TaxRegistrationList'];
export type TaxRegistrationListParams = components['schemas']['TaxRegistrationListParams'];
export type TaxRegistrationListQuery =
  QueryOf<'/v1/spaces/{spaceId}/accounting/companies/{companyId}/tax-registrations'>;
export type TaxDeterminationResult = components['schemas']['TaxDeterminationResult'];

export type TrialBalanceParams = components['schemas']['TrialBalanceParams'];
export type TrialBalanceReport = components['schemas']['TrialBalanceReportDto'];
export type VATSummaryParams = components['schemas']['VATSummaryParams'];
export type VATSummaryReport = components['schemas']['VATSummaryReportDto'];
export type LedgerParams = components['schemas']['LedgerParams'];
export type LedgerReport = components['schemas']['LedgerReportDto'];
