/**
 * Profile API Service
 * Handles profile operations exposed in the public OpenAPI.
 */

import type { ApiClient } from '../client';
import type { RequestOptions, UploadOptions } from '../config';
import type { PublicProfile } from '../types/api';

const BASE_PATH = 'profiles';

export const create = (apiClient: ApiClient) => ({
  getCurrentUser(
    referrer?: string,
    newsletter?: boolean,
    options?: RequestOptions
  ): Promise<PublicProfile> {
    const params: Record<string, string> = {};
    if (referrer) {
      params.referrer = referrer;
    }
    if (newsletter !== undefined) {
      params.newsletter = String(newsletter);
    }

    return apiClient.get<PublicProfile>(`${BASE_PATH}/me`, {
      ...options,
      params: Object.keys(params).length > 0 ? params : undefined,
    });
  },

  updateCurrentUser(
    data: Record<string, unknown>,
    image?: File,
    options?: UploadOptions
  ): Promise<PublicProfile> {
    const formData = new FormData();
    formData.append('profile', JSON.stringify(data));
    if (image) {
      formData.append('file', image, image.name);
    }

    return apiClient.uploadFormData<PublicProfile>(`${BASE_PATH}/me`, formData, {
      ...options,
      method: 'PUT',
    });
  },

  deleteData(options?: RequestOptions): Promise<void> {
    return apiClient.delete<void>(`${BASE_PATH}/deleteData`, options);
  },

  deleteAccount(options?: RequestOptions): Promise<void> {
    return apiClient.delete<void>(`${BASE_PATH}/deleteAccount`, options);
  },
});
