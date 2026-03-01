/**
 * Invoice Series Types
 * Sequential invoice number generation
 * Matches InvoiceSeriesDto.java, InvoiceSeriesCreateDto.java, InvoiceSeriesUpdateDto.java
 */

import { ListParams } from './common';

/**
 * Reset behavior for the counter
 */
export type ResetBehavior = 'NEVER' | 'YEARLY' | 'MONTHLY';

/**
 * Invoice Series DTO
 * Matches InvoiceSeriesDto.java
 */
export interface InvoiceSeries {
  id?: string;
  userId?: string;
  lastUpdate?: number;
  created?: number;
  deleted?: boolean;

  // Space ownership
  spaceId?: string;

  // Configuration
  name?: string;
  pattern?: string;
  prefix?: string;

  // Counter
  currentCounter?: number;
  resetBehavior?: ResetBehavior;
  lastResetYear?: number;
  lastResetMonth?: number;

  // Status
  active?: boolean;

  // Audit
  lastInvoiceNumber?: string;
  lastUsedTimestamp?: number;
}

/**
 * Invoice Series creation DTO
 * Matches InvoiceSeriesCreateDto.java
 */
export interface InvoiceSeriesCreateDto {
  // Space ownership (required)
  spaceId?: string;

  // Configuration (required)
  name?: string;
  pattern?: string;

  // Configuration (optional)
  prefix?: string;
  startingCounter?: number;
  resetBehavior?: ResetBehavior;
}

/**
 * Invoice Series update DTO
 * Matches InvoiceSeriesUpdateDto.java
 */
export interface InvoiceSeriesUpdateDto {
  // Configuration
  name?: string;
  pattern?: string;
  prefix?: string;
  resetBehavior?: ResetBehavior;

  // Status
  active?: boolean;

  // Counter adjustment (optional - can only increase, not decrease)
  setCounterTo?: number;
}

/**
 * Invoice number preview DTO
 * Matches InvoiceNumberPreviewDto.java
 */
export interface InvoiceNumberPreview {
  seriesId?: string;
  seriesName?: string;
  nextInvoiceNumber?: string;
  currentCounter?: number;
  nextCounter?: number;
}

/**
 * Invoice Series list parameters
 * Matches InvoiceSeriesListParams.java
 */
export interface InvoiceSeriesListParams extends ListParams {
  spaceId?: string;
  status?: 'all' | 'active' | 'inactive';
}

/**
 * Invoice Series list response
 * Matches InvoiceSeriesList.java
 */
export interface InvoiceSeriesList {
  items?: InvoiceSeries[];
  params?: ListParams;
}
