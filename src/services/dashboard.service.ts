/**
 * Dashboard API Service
 * Handles dashboard statistics and summaries
 */

import type { ApiClient } from '../client';
import { RequestOptions } from '../config';
import { Dashboard } from '../types/api';

const BASE_PATH = 'dashboards';

/**
 * Dashboard API service
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * Get dashboard data for current user
   * Includes statistics, recent activity, and alerts
   */
  get(options?: RequestOptions): Promise<Dashboard> {
    return apiClient.get<Dashboard>(`${BASE_PATH}/me`, options);
  },
});
