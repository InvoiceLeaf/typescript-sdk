/**
 * Username API Service
 * Operations for username and email lookup (internal use)
 */

import type { ApiClient } from '../client';
import type { UploadEmailList } from '../types/api';

const BASE_PATH = '/usernames';

/**
 * Username API endpoints
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * Search for upload emails
   * Upload emails are special addresses that users can send documents to for automatic processing
   * @param search - Search query to filter upload emails by address or user
   * @returns List of matching upload emails
   */
  getUploadEmails: async (search?: string): Promise<UploadEmailList> => {
    const queryParams = new URLSearchParams();
    if (search) queryParams.set('search', search);

    const query = queryParams.toString();
    return apiClient.get<UploadEmailList>(
      `${BASE_PATH}/emails${query ? `?${query}` : ''}`
    );
  },
});
