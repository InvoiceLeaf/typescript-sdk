/**
 * Document API Service
 * Handles all document-related API operations including uploads
 */

import type { ApiClient } from '../client';
import { RequestOptions, UploadOptions } from '../config';
import {
  BulkUploadResponse,
  Document,
  DocumentCreateDto,
  DocumentList,
  DocumentListParams,
  DocumentSummary,
  DocumentUpdateDto,
  DocumentUploadResponse,
  FileResponse,
} from '../types/api';

/**
 * Build space-scoped path for documents
 */
function spacePath(spaceId: string, ...segments: string[]): string {
  const base = `spaces/${encodeURIComponent(spaceId)}/documents`;
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

/**
 * Document API service
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * List documents in a space.
   * Always uses the search POST endpoint as it supports all filter params.
   */
  list(
    spaceId: string,
    params?: DocumentListParams,
    options?: RequestOptions
  ): Promise<DocumentList> {
    return apiClient.post<DocumentList>(
      spacePath(spaceId, 'search'),
      params || {},
      options
    );
  },

  /**
   * Search documents with filters
   */
  search(
    spaceId: string,
    params: DocumentListParams,
    options?: RequestOptions
  ): Promise<DocumentList> {
    return apiClient.post<DocumentList>(
      spacePath(spaceId, 'search'),
      params,
      options
    );
  },

  /**
   * Get a single document by ID
   */
  getById(
    spaceId: string,
    documentId: string,
    options?: RequestOptions
  ): Promise<Document> {
    return apiClient.get<Document>(spacePath(spaceId, documentId), options);
  },

  /**
   * Create a new document with file upload
   */
  create(
    spaceId: string,
    data: DocumentCreateDto,
    file: File,
    options?: UploadOptions
  ): Promise<Document> {
    return apiClient.uploadFile<Document>(
      spacePath(spaceId),
      file,
      { document: JSON.stringify(data) },
      options
    );
  },

  /**
   * Create a new document manually (without file)
   */
  createManual(
    spaceId: string,
    data: DocumentCreateDto,
    options?: RequestOptions
  ): Promise<Document> {
    return apiClient.post<Document>(spacePath(spaceId), data, options);
  },

  /**
   * Update an existing document
   */
  update(
    spaceId: string,
    documentId: string,
    data: DocumentUpdateDto,
    options?: RequestOptions
  ): Promise<Document> {
    return apiClient.put<Document>(
      spacePath(spaceId, documentId),
      data,
      options
    );
  },

  /**
   * Retry document processing
   */
  retry(
    spaceId: string,
    documentId: string,
    options?: RequestOptions
  ): Promise<Document> {
    return apiClient.put<Document>(
      spacePath(spaceId, documentId, 'retry'),
      null,
      options
    );
  },

  /**
   * Delete a document (soft delete)
   */
  delete(
    spaceId: string,
    documentId: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(spacePath(spaceId, documentId), options);
  },

  /**
   * Get document file as blob
   */
  getFile(
    spaceId: string,
    documentId: string,
    options?: RequestOptions
  ): Promise<Blob> {
    return apiClient.downloadFile(
      spacePath(spaceId, documentId, 'file'),
      options
    );
  },

  /**
   * Upload a single document file
   */
  upload(
    spaceId: string,
    file: File,
    params?: { categoryId?: string; tagIds?: string[] },
    options?: UploadOptions
  ): Promise<DocumentUploadResponse> {
    return apiClient.uploadFile<DocumentUploadResponse>(
      spacePath(spaceId, 'upload'),
      file,
      undefined,
      {
        ...options,
        params: params as Record<string, string | string[]>,
      }
    );
  },

  /**
   * Upload multiple document files (bulk upload)
   */
  uploadBulk(
    spaceId: string,
    files: File[],
    params?: { categoryId?: string; tagIds?: string[] },
    options?: UploadOptions
  ): Promise<BulkUploadResponse> {
    return apiClient.uploadFiles<BulkUploadResponse>(
      spacePath(spaceId, 'upload', 'bulk'),
      files,
      undefined,
      {
        ...options,
        fieldName: 'files',
        params: params as Record<string, string | string[]>,
      }
    );
  },

  /**
   * Download documents as ZIP file
   */
  downloadZip(
    spaceId: string,
    params: DocumentListParams,
    options?: RequestOptions
  ): Promise<FileResponse> {
    return apiClient.post<FileResponse>(
      spacePath(spaceId, 'zip'),
      params,
      options
    );
  },

  /**
   * Get document counter/summary statistics
   */
  getCounter(
    spaceId: string,
    options?: RequestOptions
  ): Promise<DocumentSummary> {
    return apiClient.get<DocumentSummary>(
      spacePath(spaceId, 'counter'),
      options
    );
  },
});
