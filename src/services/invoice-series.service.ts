/**
 * Invoice Series API Service
 * Handles all invoice series-related API operations
 */

import type { ApiClient } from '../client';
import { RequestOptions } from '../config';
import type {
  InvoiceSeries,
  InvoiceSeriesCreateDto,
  InvoiceSeriesUpdateDto,
  InvoiceSeriesList,
  InvoiceSeriesListParams,
  InvoiceSeriesListQuery,
  InvoiceNumberPreview,
} from '../types/api';

/**
 * Build space-scoped path for invoice series
 */
function spacePath(spaceId: string, ...segments: string[]): string {
  const base = `spaces/${encodeURIComponent(spaceId)}/invoice-series`;
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

/**
 * Invoice Series API service
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * List invoice series in a space
   */
  list(
    spaceId: string,
    params?: InvoiceSeriesListQuery,
    options?: RequestOptions
  ): Promise<InvoiceSeries[]> {
    return apiClient.get<InvoiceSeries[]>(spacePath(spaceId), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  /**
   * Search invoice series with filters
   */
  search(
    spaceId: string,
    params: InvoiceSeriesListParams,
    options?: RequestOptions
  ): Promise<InvoiceSeriesList> {
    return apiClient.post<InvoiceSeriesList>(
      spacePath(spaceId, 'search'),
      params,
      options
    );
  },

  /**
   * Get a single invoice series by ID
   */
  getById(
    spaceId: string,
    seriesId: string,
    options?: RequestOptions
  ): Promise<InvoiceSeries> {
    return apiClient.get<InvoiceSeries>(spacePath(spaceId, seriesId), options);
  },

  /**
   * Create a new invoice series
   */
  create(
    spaceId: string,
    data: InvoiceSeriesCreateDto,
    options?: RequestOptions
  ): Promise<InvoiceSeries> {
    return apiClient.post<InvoiceSeries>(spacePath(spaceId), data, options);
  },

  /**
   * Update an existing invoice series
   */
  update(
    spaceId: string,
    seriesId: string,
    data: InvoiceSeriesUpdateDto,
    options?: RequestOptions
  ): Promise<InvoiceSeries> {
    return apiClient.put<InvoiceSeries>(
      spacePath(spaceId, seriesId),
      data,
      options
    );
  },

  /**
   * Delete an invoice series (soft delete)
   */
  delete(
    spaceId: string,
    seriesId: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(spacePath(spaceId, seriesId), options);
  },

  /**
   * Get active invoice series for dropdown selection
   */
  getActive(
    spaceId: string,
    options?: RequestOptions
  ): Promise<InvoiceSeries[]> {
    return apiClient.get<InvoiceSeries[]>(
      spacePath(spaceId, 'active'),
      options
    );
  },

  /**
   * Preview the next invoice number without consuming it
   */
  previewNextNumber(
    spaceId: string,
    seriesId: string,
    options?: RequestOptions
  ): Promise<InvoiceNumberPreview> {
    return apiClient.get<InvoiceNumberPreview>(
      spacePath(spaceId, seriesId, 'preview'),
      options
    );
  },

  /**
   * Generate and consume the next invoice number
   */
  generateNextNumber(
    spaceId: string,
    seriesId: string,
    options?: RequestOptions
  ): Promise<string> {
    return apiClient.post<string>(
      spacePath(spaceId, seriesId, 'generate'),
      {},
      options
    );
  },
});
