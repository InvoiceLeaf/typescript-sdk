/**
 * Company API Service
 */

import type { ApiClient } from '../client';
import type { RequestOptions, UploadOptions } from '../config';
import type { Company, CompanyList, CompanyListParams, ListQuery } from '../types/api';

function spacePath(spaceId: string, ...segments: string[]): string {
  const base = `spaces/${encodeURIComponent(spaceId)}/companies`;
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

export const create = (apiClient: ApiClient) => ({
  list(
    spaceId: string,
    params?: ListQuery,
    options?: RequestOptions
  ): Promise<Company[]> {
    return apiClient.get<Company[]>(spacePath(spaceId), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  search(
    spaceId: string,
    params: CompanyListParams,
    options?: RequestOptions
  ): Promise<CompanyList> {
    return apiClient.post<CompanyList>(spacePath(spaceId, 'search'), params, options);
  },

  getById(
    spaceId: string,
    companyId: string,
    options?: RequestOptions
  ): Promise<Company> {
    return apiClient.get<Company>(spacePath(spaceId, companyId), options);
  },

  create(
    spaceId: string,
    data: Record<string, unknown>,
    logo?: File,
    options?: UploadOptions
  ): Promise<Company> {
    const formData = new FormData();
    formData.append('company', JSON.stringify(data));
    if (logo) {
      formData.append('file', logo, logo.name);
    }

    return apiClient.uploadFormData<Company>(spacePath(spaceId), formData, options);
  },

  update(
    spaceId: string,
    companyId: string,
    data: Record<string, unknown>,
    logo?: File,
    options?: UploadOptions
  ): Promise<Company> {
    const formData = new FormData();
    formData.append('company', JSON.stringify(data));
    if (logo) {
      formData.append('file', logo, logo.name);
    }

    return apiClient.uploadFormData<Company>(
      spacePath(spaceId, companyId),
      formData,
      {
        ...options,
        method: 'PUT',
      }
    );
  },

  delete(
    spaceId: string,
    companyId: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(spacePath(spaceId, companyId), options);
  },

  getLogo(
    spaceId: string,
    companyId: string,
    options?: RequestOptions
  ): Promise<Blob> {
    return apiClient.downloadFile(spacePath(spaceId, companyId, 'logo'), options);
  },

  setBillingAddress(
    spaceId: string,
    companyId: string,
    value: boolean,
    options?: RequestOptions
  ): Promise<Company> {
    return apiClient.put<Company>(spacePath(spaceId, companyId, 'billing-address'), null, {
      ...options,
      params: { value },
    });
  },
});
