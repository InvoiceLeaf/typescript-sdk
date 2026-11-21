/**
 * Export API Service
 * Handles document export operations
 */

import type { ApiClient } from '../client';
import { RequestOptions } from '../config';
import {
  Export,
  ExportCreateDto,
  ExportList,
  ExportListParams,
  ListQuery,
} from '../types/api';

/**
 * Build space-scoped path for exports
 */
function spacePath(spaceId: string, ...segments: string[]): string {
  const base = `spaces/${encodeURIComponent(spaceId)}/exports`;
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

/**
 * Export API service
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * List exports in a space
   */
  list(
    spaceId: string,
    params?: ListQuery,
    options?: RequestOptions
  ): Promise<Export[]> {
    return apiClient.get<Export[]>(spacePath(spaceId), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  /**
   * Search exports with filters
   */
  search(
    spaceId: string,
    params: ExportListParams,
    options?: RequestOptions
  ): Promise<ExportList> {
    return apiClient.post<ExportList>(
      spacePath(spaceId, 'search'),
      params,
      options
    );
  },

  /**
   * Get a single export by ID
   */
  getById(
    spaceId: string,
    exportId: string,
    options?: RequestOptions
  ): Promise<Export> {
    return apiClient.get<Export>(spacePath(spaceId, exportId), options);
  },

  /**
   * Create a new export (processed asynchronously)
   */
  create(
    spaceId: string,
    data: ExportCreateDto,
    options?: RequestOptions
  ): Promise<Export> {
    return apiClient.post<Export>(spacePath(spaceId), data, options);
  },

  /**
   * Delete an export
   */
  delete(
    spaceId: string,
    exportId: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(spacePath(spaceId, exportId), options);
  },

  /**
   * Download export file
   */
  downloadFile(
    spaceId: string,
    exportId: string,
    options?: RequestOptions
  ): Promise<Blob> {
    return apiClient.downloadFile(
      spacePath(spaceId, exportId, 'file'),
      options
    );
  },
});
