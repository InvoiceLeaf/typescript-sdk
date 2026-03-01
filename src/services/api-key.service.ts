/**
 * API Key Service
 * Handles API key management for programmatic access
 */

import type { ApiClient } from '../client';
import { RequestOptions } from '../config';
import {
  ApiKey,
  ApiKeyCreateRequest,
  ApiKeyList,
  ApiKeyResponse,
} from '../types/api';

const BASE_PATH = 'api-keys';

/**
 * API Key service
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * List all API keys for the current user (excludes secrets)
   */
  list(options?: RequestOptions): Promise<ApiKeyList> {
    return apiClient.get<ApiKeyList>(BASE_PATH, options);
  },

  /**
   * Get a single API key by ID (excludes secret)
   */
  getById(id: string, options?: RequestOptions): Promise<ApiKey> {
    return apiClient.get<ApiKey>(
      `${BASE_PATH}/${encodeURIComponent(id)}`,
      options
    );
  },

  /**
   * Create a new API key
   * Note: The full secret is ONLY returned once at creation time
   */
  create(
    data: ApiKeyCreateRequest,
    options?: RequestOptions
  ): Promise<ApiKeyResponse> {
    return apiClient.post<ApiKeyResponse>(BASE_PATH, data, options);
  },

  /**
   * Revoke an API key (makes it unusable but keeps record)
   */
  revoke(id: string, options?: RequestOptions): Promise<void> {
    return apiClient.post<void>(
      `${BASE_PATH}/${encodeURIComponent(id)}/revoke`,
      null,
      options
    );
  },

  /**
   * Delete an API key permanently
   */
  delete(id: string, options?: RequestOptions): Promise<boolean> {
    return apiClient.deleteWithStatus(
      `${BASE_PATH}/${encodeURIComponent(id)}`,
      options
    );
  },

  /**
   * Revoke all API keys for the current user
   */
  revokeAll(options?: RequestOptions): Promise<void> {
    return apiClient.post<void>(`${BASE_PATH}/revoke-all`, null, options);
  },
});
