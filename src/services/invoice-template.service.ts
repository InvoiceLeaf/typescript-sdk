/**
 * Invoice Template API Service
 */

import type { ApiClient } from '../client';
import type { RequestOptions } from '../config';
import type {
  InvoiceTemplate,
  InvoiceTemplateCreateDto,
  InvoiceTemplateListQuery,
  InvoiceTemplatePopulated,
  InvoiceTemplateUpdateDto,
} from '../types/api';

function spacePath(spaceId: string, ...segments: string[]): string {
  const base = `spaces/${encodeURIComponent(spaceId)}/invoice-templates`;
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

export const create = (apiClient: ApiClient) => ({
  list(
    spaceId: string,
    params?: InvoiceTemplateListQuery,
    options?: RequestOptions
  ): Promise<InvoiceTemplate[]> {
    return apiClient.get<InvoiceTemplate[]>(spacePath(spaceId), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  getById(
    spaceId: string,
    templateId: string,
    options?: RequestOptions
  ): Promise<InvoiceTemplate> {
    return apiClient.get<InvoiceTemplate>(spacePath(spaceId, templateId), options);
  },

  create(
    spaceId: string,
    data: InvoiceTemplateCreateDto,
    options?: RequestOptions
  ): Promise<InvoiceTemplate> {
    return apiClient.post<InvoiceTemplate>(spacePath(spaceId), data, options);
  },

  update(
    spaceId: string,
    templateId: string,
    data: InvoiceTemplateUpdateDto,
    options?: RequestOptions
  ): Promise<InvoiceTemplate> {
    return apiClient.put<InvoiceTemplate>(spacePath(spaceId, templateId), data, options);
  },

  delete(
    spaceId: string,
    templateId: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(spacePath(spaceId, templateId), options);
  },

  duplicate(
    spaceId: string,
    templateId: string,
    options?: RequestOptions
  ): Promise<InvoiceTemplate> {
    return apiClient.post<InvoiceTemplate>(
      spacePath(spaceId, templateId, 'duplicate'),
      null,
      options
    );
  },

  /**
   * Returns the template together with its inputs filled from a document.
   */
  populate(
    spaceId: string,
    templateId: string,
    documentId: string,
    options?: RequestOptions
  ): Promise<InvoiceTemplatePopulated> {
    return apiClient.get<InvoiceTemplatePopulated>(
      spacePath(spaceId, templateId, 'populate', documentId),
      options
    );
  },
});
