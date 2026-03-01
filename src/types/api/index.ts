import type { components, operations, paths } from '../openapi';

export type OpenApiComponents = components;
export type OpenApiPaths = paths;
export type OpenApiOperations = operations;

// Common
export type ListParams = components['schemas']['ListParams'];
export type FileResponse = components['schemas']['FileResponse'];

// Barcode
export type DocumentBarcode = components['schemas']['DocumentBarcodeDto'];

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
export type DocumentUpdateDto = components['schemas']['DocumentUpdateDto'];
export type DocumentList = components['schemas']['DocumentList'];
export type DocumentListParams = components['schemas']['DocumentListParams'];
export type DocumentUploadResponse = components['schemas']['DocumentUploadResponseDto'];
export type BulkUploadResponse = components['schemas']['BulkUploadResponse'];

// Export
export type Export = components['schemas']['ExportDto'];
export type ExportCreateDto = components['schemas']['ExportCreateDto'];
export type ExportList = components['schemas']['ExportList'];
export type ExportListParams = components['schemas']['ExportListParams'];

// Invoice Series
export type InvoiceSeries = components['schemas']['InvoiceSeriesDto'];
export type InvoiceSeriesCreateDto = components['schemas']['InvoiceSeriesCreateDto'];
export type InvoiceSeriesUpdateDto = components['schemas']['InvoiceSeriesUpdateDto'];
export type InvoiceSeriesList = components['schemas']['InvoiceSeriesList'];
export type InvoiceSeriesListParams = components['schemas']['InvoiceSeriesListParams'];
export type InvoiceNumberPreview = components['schemas']['InvoiceNumberPreviewDto'];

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

// Space
export type Space = components['schemas']['SpaceDto'];
export type SpaceCreateDto = components['schemas']['SpaceCreateDto'];
export type SpaceUpdateDto = components['schemas']['SpaceUpdateDto'];
export type SpaceList = components['schemas']['SpaceList'];
export type SpaceListParams = components['schemas']['SpaceListParams'];

// Space members
export type MemberList = components['schemas']['MemberList'];
export type SpaceMember = components['schemas']['SpaceMemberDto'];
export type SpaceMemberCreateDto = components['schemas']['SpaceMemberCreateDto'];
export type SpaceMemberUpdateDto = components['schemas']['SpaceMemberUpdateDto'];
export type SpaceMemberList = components['schemas']['SpaceMemberList'];
export type SpaceMemberListParams = components['schemas']['SpaceMemberListParams'];

// Statistics
export type Statistics = components['schemas']['Statistics'];

// Tags
export type Tag = components['schemas']['TagDto'];
export type TagCreateDto = components['schemas']['TagCreateDto'];
export type TagUpdateDto = components['schemas']['TagUpdateDto'];
export type TagList = components['schemas']['TagList'];
export type TagListParams = components['schemas']['TagListParams'];

// Accounting
export type Payment = components['schemas']['PaymentDto'];
export type PaymentCreateDto = components['schemas']['PaymentCreateDto'];
export type PaymentUpdateDto = components['schemas']['PaymentUpdateDto'];
export type PaymentList = components['schemas']['PaymentList'];
export type PaymentListParams = components['schemas']['PaymentListParams'];
export type PaymentAllocation = components['schemas']['PaymentAllocationDto'];
export type AllocationCreateDto = components['schemas']['AllocationCreateDto'];

export type AccountingPeriod = components['schemas']['AccountingPeriodDto'];
export type AccountingPeriodCreateDto = components['schemas']['AccountingPeriodCreateDto'];
export type AccountingPeriodList = components['schemas']['AccountingPeriodList'];
export type AccountingPeriodListParams = components['schemas']['AccountingPeriodListParams'];

export type JournalEntry = components['schemas']['JournalEntryDto'];
export type JournalEntryList = components['schemas']['JournalEntryList'];
export type JournalEntryListParams = components['schemas']['JournalEntryListParams'];
export type PostingProposal = components['schemas']['PostingProposalDto'];

export type TaxRegistration = components['schemas']['TaxRegistrationDto'];
export type TaxRegistrationCreateDto = components['schemas']['TaxRegistrationCreateDto'];
export type TaxRegistrationUpdateDto = components['schemas']['TaxRegistrationUpdateDto'];
export type TaxRegistrationList = components['schemas']['TaxRegistrationList'];
export type TaxRegistrationListParams = components['schemas']['TaxRegistrationListParams'];
export type TaxDeterminationResult = components['schemas']['TaxDeterminationResult'];

export type TrialBalanceParams = components['schemas']['TrialBalanceParams'];
export type TrialBalanceReport = components['schemas']['TrialBalanceReportDto'];
export type VATSummaryParams = components['schemas']['VATSummaryParams'];
export type VATSummaryReport = components['schemas']['VATSummaryReportDto'];
export type LedgerParams = components['schemas']['LedgerParams'];
export type LedgerReport = components['schemas']['LedgerReportDto'];
