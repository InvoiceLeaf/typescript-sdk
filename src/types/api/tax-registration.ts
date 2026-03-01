/**
 * Tax Registration Types
 * Tax registration tracking for accounting operations
 * Matches TaxRegistrationDto.java, TaxRegistrationCreateDto.java, TaxRegistrationUpdateDto.java, etc.
 */

import { ListParams } from './common';
import type { Company } from './company';

/**
 * Tax system enum values
 * Matches TaxSystem.java
 */
export type TaxSystem =
  | 'EU_VAT'
  | 'US_SALES_TAX'
  | 'CA_GST_HST'
  | 'AU_GST'
  | 'JP_JCT'
  | 'UK_VAT'
  | 'IN_GST'
  | 'CH_VAT'
  | 'NONE';

/**
 * Verification status enum values
 * Matches VerificationStatus.java
 */
export type VerificationStatus =
  | 'UNVERIFIED'
  | 'VERIFIED'
  | 'INVALID'
  | 'SERVICE_UNAVAILABLE'
  | 'PENDING'
  | 'EXPIRED';

/**
 * Tax treatment enum values
 * Matches TaxTreatment.java
 */
export type TaxTreatment =
  | 'DOMESTIC_TAXABLE'
  | 'DOMESTIC_EXEMPT'
  | 'EU_INTRA_COMMUNITY'
  | 'EU_REVERSE_CHARGE'
  | 'EXPORT'
  | 'IMPORT'
  | 'MARGIN_SCHEME'
  | 'SMALL_BUSINESS_EXEMPT'
  | 'TRIANGULAR'
  | 'NEEDS_REVIEW'
  | 'UNKNOWN';

/**
 * Tax determination status enum values
 * Matches TaxDeterminationStatus.java
 */
export type TaxDeterminationStatus =
  | 'AUTO'
  | 'OVERRIDDEN'
  | 'NEEDS_REVIEW'
  | 'SKIPPED'
  | 'PENDING'
  | 'ERROR';

/**
 * VAT liability enum values
 * Matches VatLiability.java
 */
export type VatLiability =
  | 'SUPPLIER'
  | 'CUSTOMER'
  | 'NONE'
  | 'SPLIT'
  | 'UNKNOWN';

/**
 * Tax role enum values
 * Matches TaxRole.java
 */
export type TaxRole =
  | 'INVOICE_TAX'
  | 'SELF_ASSESSED_PAYABLE'
  | 'SELF_ASSESSED_RECOVERABLE'
  | 'IMPORT_TAX'
  | 'USE_TAX'
  | 'WITHHOLDING';

/**
 * Rate source enum values
 * Matches RateSource.java
 */
export type RateSource =
  | 'MANUAL'
  | 'PROVIDER'
  | 'RULESET'
  | 'AUTHORITY'
  | 'DOCUMENT'
  | 'UNKNOWN';

/**
 * Tax Registration DTO
 * Matches TaxRegistrationDto.java
 */
export interface TaxRegistration {
  id?: string;
  userId?: string;
  lastUpdate?: number;
  created?: number;
  deleted?: boolean;
  spaceId?: string;
  companyId?: string;
  company?: Company;
  taxSystem?: TaxSystem;
  countryCode?: string;
  region?: string;
  registrationNumber?: string;
  validFrom?: string; // ISO 8601 format (YYYY-MM-DD)
  validTo?: string; // ISO 8601 format (YYYY-MM-DD)
  verificationStatus?: VerificationStatus;
  lastVerifiedAt?: number;
  verificationMeta?: string;
  label?: string;
  notes?: string;
}

/**
 * Tax Registration creation DTO
 * Matches TaxRegistrationCreateDto.java
 */
export interface TaxRegistrationCreateDto {
  spaceId?: string;
  companyId?: string;
  taxSystem?: TaxSystem;
  countryCode?: string;
  region?: string;
  registrationNumber?: string;
  validFrom?: string; // ISO 8601 format (YYYY-MM-DD)
  validTo?: string; // ISO 8601 format (YYYY-MM-DD)
  label?: string;
  notes?: string;
}

/**
 * Tax Registration update DTO
 * Matches TaxRegistrationUpdateDto.java
 */
export interface TaxRegistrationUpdateDto {
  taxSystem?: TaxSystem;
  countryCode?: string;
  region?: string;
  registrationNumber?: string;
  validFrom?: string; // ISO 8601 format (YYYY-MM-DD)
  validTo?: string; // ISO 8601 format (YYYY-MM-DD)
  label?: string;
  notes?: string;
}

/**
 * Tax Registration list parameters
 * Matches TaxRegistrationListParams.java
 */
export interface TaxRegistrationListParams extends ListParams {
  spaceId?: string;
  companyId?: string;
  taxSystem?: TaxSystem;
  countryCode?: string;
  verificationStatus?: VerificationStatus;
}

/**
 * Tax Registration list response
 * Matches TaxRegistrationList.java
 */
export interface TaxRegistrationList {
  items?: TaxRegistration[];
  params?: TaxRegistrationListParams;
  total?: number;
}

/**
 * Tax Determination Result
 * Matches TaxDeterminationResult.java
 */
export interface TaxDeterminationResult {
  taxTreatment?: TaxTreatment;
  taxSystem?: TaxSystem;
  taxCountry?: string;
  taxRegion?: string;
  vatLiability?: VatLiability;
  taxExemptionReason?: string;
  status?: TaxDeterminationStatus;
  traceLog?: string[];
  invoiceWording?: string;
}
