/**
 * Company API Service
 * Handles all company-related API operations
 */

import type { ApiClient } from '../client';
import { RequestOptions, UploadOptions } from '../config';
import {
  Company,
  CompanyCreateDto,
  CompanyList,
  CompanyListParams,
  CompanyUpdateDto,
} from '../types/api';

/**
 * Build space-scoped path for companies
 */
function spacePath(spaceId: string, ...segments: string[]): string {
  const base = `spaces/${encodeURIComponent(spaceId)}/companies`;
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

/**
 * Company API service
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * List companies in a space
   */
  list(
    spaceId: string,
    params?: CompanyListParams,
    options?: RequestOptions
  ): Promise<CompanyList> {
    return apiClient.get<CompanyList>(spacePath(spaceId), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  /**
   * Search companies with filters
   */
  search(
    spaceId: string,
    params: CompanyListParams,
    options?: RequestOptions
  ): Promise<CompanyList> {
    return apiClient.post<CompanyList>(
      spacePath(spaceId, 'search'),
      params,
      options
    );
  },

  /**
   * Get a single company by ID
   */
  getById(
    spaceId: string,
    companyId: string,
    options?: RequestOptions
  ): Promise<Company> {
    return apiClient.get<Company>(spacePath(spaceId, companyId), options);
  },

  /**
   * Create a new company with optional logo
   */
  create(
    spaceId: string,
    data: CompanyCreateDto,
    logo?: File,
    options?: UploadOptions
  ): Promise<Company> {
    if (logo) {
      return apiClient.uploadFile<Company>(
        spacePath(spaceId),
        logo,
        { company: JSON.stringify(data) },
        { ...options, fieldName: 'file' }
      );
    }

    // Create FormData even without logo to match backend expectation
    const formData = new FormData();
    formData.append('company', JSON.stringify(data));
    return apiClient.uploadFormData<Company>(
      spacePath(spaceId),
      formData,
      options
    );
  },

  /**
   * Update an existing company with optional new logo
   */
  update(
    spaceId: string,
    companyId: string,
    data: CompanyUpdateDto,
    logo?: File,
    options?: UploadOptions
  ): Promise<Company> {
    const formData = new FormData();
    formData.append('company', JSON.stringify(data));
    if (logo) {
      formData.append('file', logo, logo.name);
    }

    // Note: This uses PUT but FormData upload
    return apiClient.put<Company>(
      spacePath(spaceId, companyId),
      formData,
      options
    );
  },

  /**
   * Delete a company (soft delete)
   */
  delete(
    spaceId: string,
    companyId: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(spacePath(spaceId, companyId), options);
  },

  /**
   * Get company logo as blob
   */
  getLogo(
    spaceId: string,
    companyId: string,
    options?: RequestOptions
  ): Promise<Blob> {
    return apiClient.downloadFile(spacePath(spaceId, companyId, 'logo'), {
      ...options,
      skipAuth: true, // Logo endpoint is public
    });
  },

  /**
   * Batch create multiple companies
   */
  batchCreate(
    spaceId: string,
    companies: CompanyCreateDto[],
    options?: RequestOptions
  ): Promise<void> {
    return apiClient.post<void>(
      spacePath(spaceId, 'batch'),
      companies,
      options
    );
  },

  /**
   * List companies marked as billing addresses
   */
  listBillingAddresses(
    spaceId: string,
    options?: RequestOptions
  ): Promise<CompanyList> {
    return apiClient.get<CompanyList>(spacePath(spaceId), {
      ...options,
      params: { billingAddress: true },
    });
  },
});
