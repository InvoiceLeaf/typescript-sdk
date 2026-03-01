/**
 * Invoice Template API Service
 * Handles all invoice template-related API operations
 */

import type { ApiClient } from '../client';
import { RequestOptions } from '../config';
import {
  InvoiceTemplate,
  InvoiceTemplateCreateDto,
  InvoiceTemplateList,
  InvoiceTemplateListParams,
  InvoiceTemplatePopulatedDto,
  InvoiceTemplateUpdateDto,
} from '../types/api';

/**
 * Build space-scoped path for invoice templates
 */
function spacePath(spaceId: string, ...segments: string[]): string {
  const base = `spaces/${encodeURIComponent(spaceId)}/invoice-templates`;
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

/**
 * Invoice Template API service
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * List invoice templates in a space
   */
  list(
    spaceId: string,
    params?: InvoiceTemplateListParams,
    options?: RequestOptions
  ): Promise<InvoiceTemplateList> {
    return apiClient.get<InvoiceTemplateList>(spacePath(spaceId), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  /**
   * Get a single invoice template by ID
   */
  getById(
    spaceId: string,
    templateId: string,
    options?: RequestOptions
  ): Promise<InvoiceTemplate> {
    return apiClient.get<InvoiceTemplate>(
      spacePath(spaceId, templateId),
      options
    );
  },

  /**
   * Create a new invoice template
   */
  create(
    spaceId: string,
    data: InvoiceTemplateCreateDto,
    options?: RequestOptions
  ): Promise<InvoiceTemplate> {
    return apiClient.post<InvoiceTemplate>(
      spacePath(spaceId),
      data,
      options
    );
  },

  /**
   * Update an existing invoice template
   */
  update(
    spaceId: string,
    templateId: string,
    data: InvoiceTemplateUpdateDto,
    options?: RequestOptions
  ): Promise<InvoiceTemplate> {
    return apiClient.put<InvoiceTemplate>(
      spacePath(spaceId, templateId),
      data,
      options
    );
  },

  /**
   * Delete an invoice template (soft delete)
   */
  delete(
    spaceId: string,
    templateId: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(
      spacePath(spaceId, templateId),
      options
    );
  },

  /**
   * Duplicate an invoice template
   */
  duplicate(
    spaceId: string,
    templateId: string,
    options?: RequestOptions
  ): Promise<InvoiceTemplate> {
    return apiClient.post<InvoiceTemplate>(
      spacePath(spaceId, templateId, 'duplicate'),
      {},
      options
    );
  },

  /**
   * Get populated template data for a document
   */
  populate(
    spaceId: string,
    templateId: string,
    documentId: string,
    options?: RequestOptions
  ): Promise<InvoiceTemplatePopulatedDto> {
    return apiClient.get<InvoiceTemplatePopulatedDto>(
      spacePath(spaceId, templateId, 'populate', documentId),
      options
    );
  },
});
