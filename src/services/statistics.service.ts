/**
 * Statistics API Service
 * Handles statistics and analytics data retrieval
 */

import type { ApiClient } from '../client';
import { RequestOptions } from '../config';
import { Statistics, DocumentListParams } from '../types/api';

const BASE_PATH = 'statistics';

/**
 * Statistics API service
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * Get statistics based on filter parameters
   * @param params Filter parameters (date range, categories, tags, etc.)
   * @param options Request options
   * @returns Statistics with summary, spending over time, by category, and top suppliers
   */
  get(
    params?: DocumentListParams,
    options?: RequestOptions
  ): Promise<Statistics> {
    return apiClient.post<Statistics>(`${BASE_PATH}`, params ?? {}, options);
  },
});
