/**
 * Document API Service
 * Handles document CRUD, upload, and streaming status operations.
 */

import type { ApiClient } from '../client';
import type { RequestOptions, UploadOptions } from '../config';
import type {
  BulkUploadResponse,
  Document,
  DocumentCreateDto,
  DocumentList,
  DocumentListParams,
  DocumentUpdateDto,
  DocumentUploadResponse,
  FileResponse,
  ListQuery,
} from '../types/api';

function spacePath(spaceId: string, ...segments: string[]): string {
  const base = `spaces/${encodeURIComponent(spaceId)}/documents`;
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

export const create = (apiClient: ApiClient) => ({
  list(
    spaceId: string,
    params?: ListQuery,
    options?: RequestOptions
  ): Promise<Document[]> {
    return apiClient.get<Document[]>(spacePath(spaceId), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  search(
    spaceId: string,
    params: DocumentListParams,
    options?: RequestOptions
  ): Promise<DocumentList> {
    return apiClient.post<DocumentList>(spacePath(spaceId, 'search'), params, options);
  },

  getById(
    spaceId: string,
    documentId: string,
    options?: RequestOptions
  ): Promise<Document> {
    return apiClient.get<Document>(spacePath(spaceId, documentId), options);
  },

  create(
    spaceId: string,
    data: Record<string, unknown>,
    file?: File,
    options?: UploadOptions
  ): Promise<Document> {
    const formData = new FormData();
    formData.append('document', JSON.stringify(data));
    if (file) {
      formData.append('file', file, file.name);
    }

    return apiClient.uploadFormData<Document>(spacePath(spaceId), formData, options);
  },

  /**
   * Creates a document from JSON data without a file attachment.
   */
  createJson(
    spaceId: string,
    data: DocumentCreateDto,
    options?: RequestOptions
  ): Promise<Document> {
    return apiClient.post<Document>(spacePath(spaceId), data, options);
  },

  update(
    spaceId: string,
    documentId: string,
    data: DocumentUpdateDto,
    options?: RequestOptions
  ): Promise<Document> {
    return apiClient.put<Document>(spacePath(spaceId, documentId), data, options);
  },

  retry(
    spaceId: string,
    documentId: string,
    options?: RequestOptions
  ): Promise<Document> {
    return apiClient.put<Document>(spacePath(spaceId, documentId, 'retry'), null, options);
  },

  delete(
    spaceId: string,
    documentId: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(spacePath(spaceId, documentId), options);
  },

  getFile(
    spaceId: string,
    documentId: string,
    options?: RequestOptions
  ): Promise<Blob> {
    return apiClient.downloadFile(spacePath(spaceId, documentId, 'file'), options);
  },

  /**
   * Attaches a PDF to a document that has no file yet, such as an invoice
   * created from data whose PDF was rendered from an invoice template. The
   * file is not read by AI processing. Fails with 400 when the file is not a
   * PDF and with 409 when the document already has a file or is locked.
   */
  attachFile(
    spaceId: string,
    documentId: string,
    file: File,
    options?: UploadOptions
  ): Promise<Document> {
    return apiClient.uploadFile<Document>(
      spacePath(spaceId, documentId, 'file'),
      file,
      undefined,
      options
    );
  },

  streamStatus(
    spaceId: string,
    documentId: string,
    options?: { signal?: AbortSignal; headers?: Record<string, string> }
  ): Promise<Response> {
    return apiClient.getEventStream(spacePath(spaceId, documentId, 'status', 'stream'), options);
  },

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

  downloadZip(
    spaceId: string,
    params: DocumentListParams,
    options?: RequestOptions
  ): Promise<FileResponse> {
    return apiClient.post<FileResponse>(spacePath(spaceId, 'zip'), params, options);
  },
});
