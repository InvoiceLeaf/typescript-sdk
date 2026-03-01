/**
 * Profile API Service
 * Handles user profile operations
 */

import type { ApiClient } from '../client';
import { RequestOptions, UploadOptions } from '../config';
import {
  Profile,
  ProfileAction,
  ProfileList,
  ProfileListParams,
  ProfileStatistic,
  ProfileUpdateDto,
  PublicProfile,
  PublicProfileUpdateDto,
  Transfer,
  UploadEmailList,
} from '../types/api';

const BASE_PATH = 'profiles';

/**
 * Profile API service
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * Get current user's profile
   * Creates default profile/space on first login
   * @param referrer - Optional referral source
   * @param newsletter - Optional newsletter subscription preference (only used for new users)
   */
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

  /**
   * Update current user's profile with optional profile image
   */
  updateCurrentUser(
    data: PublicProfileUpdateDto,
    image?: File,
    options?: UploadOptions
  ): Promise<PublicProfile> {
    const formData = new FormData();
    formData.append('profile', JSON.stringify(data));
    if (image) {
      formData.append('file', image, image.name);
    }

    return apiClient.uploadFormData<PublicProfile>(
      `${BASE_PATH}/me`,
      formData,
      {
        ...options,
        method: 'PUT', // Backend expects PUT for profile updates
      }
    );
  },

  /**
   * Get upload email addresses for document ingestion
   */
  getUploadEmails(options?: RequestOptions): Promise<UploadEmailList> {
    return apiClient.get<UploadEmailList>(`${BASE_PATH}/me/emails`, options);
  },

  /**
   * Unsubscribe user from marketing emails
   */
  unsubscribe(userId: string, options?: RequestOptions): Promise<void> {
    return apiClient.post<void>(
      `${BASE_PATH}/unsubscribe/${encodeURIComponent(userId)}`,
      null,
      {
        ...options,
        skipAuth: true, // Public endpoint
      }
    );
  },

  /**
   * Perform profile action (password recovery, email verification)
   */
  action(data: ProfileAction, options?: RequestOptions): Promise<void> {
    return apiClient.post<void>(`${BASE_PATH}/action`, data, {
      ...options,
      skipAuth: true, // Public endpoint
    });
  },

  /**
   * Delete user data (GDPR compliance - keeps profile)
   */
  deleteData(options?: RequestOptions): Promise<void> {
    return apiClient.delete<void>(`${BASE_PATH}/deleteData`, options);
  },

  /**
   * Delete user account completely (irreversible)
   */
  deleteAccount(options?: RequestOptions): Promise<void> {
    return apiClient.delete<void>(`${BASE_PATH}/deleteAccount`, options);
  },

  // ============================================================
  // Admin endpoints
  // ============================================================

  /**
   * Get profile by ID (admin only)
   */
  adminGetById(userId: string, options?: RequestOptions): Promise<Profile> {
    return apiClient.get<Profile>(
      `${BASE_PATH}/admin/${encodeURIComponent(userId)}`,
      options
    );
  },

  /**
   * Update profile (admin only)
   */
  adminUpdate(
    userId: string,
    data: ProfileUpdateDto,
    options?: RequestOptions
  ): Promise<Profile> {
    return apiClient.put<Profile>(
      `${BASE_PATH}/admin/${encodeURIComponent(userId)}`,
      data,
      options
    );
  },

  /**
   * Remove profile (admin only)
   */
  adminRemove(userId: string, options?: RequestOptions): Promise<void> {
    return apiClient.delete<void>(
      `${BASE_PATH}/admin/${encodeURIComponent(userId)}`,
      options
    );
  },

  /**
   * Search profiles (admin only)
   */
  adminSearch(
    params: ProfileListParams,
    options?: RequestOptions
  ): Promise<ProfileList> {
    return apiClient.post<ProfileList>(
      `${BASE_PATH}/admin/search`,
      params,
      options
    );
  },

  /**
   * Transfer account data between users (admin only)
   */
  adminTransfer(data: Transfer, options?: RequestOptions): Promise<void> {
    return apiClient.post<void>(`${BASE_PATH}/admin/transfer`, data, options);
  },

  /**
   * Get profile statistics (admin only)
   */
  adminGetStatistics(
    params?: { from?: string; to?: string },
    options?: RequestOptions
  ): Promise<ProfileStatistic> {
    return apiClient.post<ProfileStatistic>(
      `${BASE_PATH}/admin/statistic`,
      params,
      options
    );
  },
});
