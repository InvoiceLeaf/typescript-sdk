/**
 * Space Types
 * Space (workspace) management for multi-tenant data isolation
 * Matches SpaceDto.java, SpaceCreateDto.java, SpaceUpdateDto.java, SpacePermissionDto.java
 */

import { ListParams } from './common';
import { Currency } from './currency';

// Note: Company is imported from company.ts which imports Space
// TypeScript handles type-only circular imports correctly
import type { Company } from './company';

/**
 * Space permission DTO
 * Matches SpacePermissionDto.java
 */
export interface SpacePermission {
  role?: string;
}

/**
 * Space DTO - Workspace for organizing documents
 * Matches SpaceDto.java
 */
export interface Space {
  id?: string;
  organizationId?: string;
  name?: string;
  description?: string;
  image?: string;
  color?: number;
  defaultSupplier?: Company;
  defaultReceiver?: Company;
  defaultCurrency?: Currency;
  /** Base currency for aggregated statistics (ISO 4217, e.g., "EUR", "USD"). If null, statistics are grouped by currency. */
  baseCurrency?: string | null;
  completionRateInvoiceId?: boolean;
  completionRateInvoiceDate?: boolean;
  completionRateSupplier?: boolean;
  completionRateReceiver?: boolean;
  completionRateTotalAmount?: boolean;
  completionRateTaxAmount?: boolean;
  completionRateDueDate?: boolean;
  userId?: string;
  lastUpdate?: number;
  created?: number;
  archived?: boolean;
  deleted?: boolean;
  permission?: SpacePermission;
  categories?: number;
  tags?: number;
  documents?: number;
  members?: number;
}

/**
 * Space creation DTO
 * Matches SpaceCreateDto.java
 */
export interface SpaceCreateDto {
  organizationId?: string;
  name?: string;
  description?: string;
  image?: string;
  color?: number;
  defaultSupplierId?: string;
  defaultReceiverId?: string;
  defaultCurrencyId?: string;
  /** Base currency for aggregated statistics (ISO 4217, e.g., "EUR", "USD"). If null, statistics are grouped by currency. */
  baseCurrency?: string | null;
  completionRateInvoiceId?: boolean;
  completionRateInvoiceDate?: boolean;
  completionRateSupplier?: boolean;
  completionRateReceiver?: boolean;
  completionRateTotalAmount?: boolean;
  completionRateTaxAmount?: boolean;
  completionRateDueDate?: boolean;
}

/**
 * Space update DTO
 * Matches SpaceUpdateDto.java
 */
export interface SpaceUpdateDto {
  name?: string;
  description?: string;
  image?: string;
  color?: number;
  defaultSupplierId?: string;
  defaultReceiverId?: string;
  defaultCurrencyId?: string;
  /** Base currency for aggregated statistics (ISO 4217, e.g., "EUR", "USD"). If null, statistics are grouped by currency. */
  baseCurrency?: string | null;
  completionRateInvoiceId?: boolean;
  completionRateInvoiceDate?: boolean;
  completionRateSupplier?: boolean;
  completionRateReceiver?: boolean;
  completionRateTotalAmount?: boolean;
  completionRateTaxAmount?: boolean;
  completionRateDueDate?: boolean;
  deleted?: boolean;
}

/**
 * Space list parameters
 * Matches SpaceListParams.java (extends ListParams with no additional fields)
 */
export interface SpaceListParams extends ListParams {}

/**
 * Space list response
 * Matches SpaceList.java
 */
export interface SpaceList {
  items?: Space[];
  params?: ListParams;
}
