/**
 * Space API Service
 * Handles all space-related API operations
 */

import type { ApiClient } from '../client';
import { RequestOptions } from '../config';
import {
  Space,
  SpaceCreateDto,
  SpaceList,
  SpaceListParams,
  SpaceListQuery,
  SpaceUpdateDto,
} from '../types/api';

const BASE_PATH = 'spaces';

/**
 * Space API service
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * List all spaces for the current user
   */
  list(params?: SpaceListQuery, options?: RequestOptions): Promise<SpaceList> {
    return apiClient.get<SpaceList>(BASE_PATH, {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  /**
   * Search spaces with filters
   */
  search(
    params: SpaceListParams,
    options?: RequestOptions
  ): Promise<SpaceList> {
    return apiClient.post<SpaceList>(`${BASE_PATH}/search`, params, options);
  },

  /**
   * Get a single space by ID
   */
  getById(id: string, options?: RequestOptions): Promise<Space> {
    return apiClient.get<Space>(
      `${BASE_PATH}/${encodeURIComponent(id)}`,
      options
    );
  },

  /**
   * Create a new space
   */
  create(data: SpaceCreateDto, options?: RequestOptions): Promise<Space> {
    return apiClient.post<Space>(BASE_PATH, data, options);
  },

  /**
   * Update an existing space
   */
  update(
    id: string,
    data: SpaceUpdateDto,
    options?: RequestOptions
  ): Promise<Space> {
    return apiClient.put<Space>(
      `${BASE_PATH}/${encodeURIComponent(id)}`,
      data,
      options
    );
  },

  /**
   * Delete a space (soft delete)
   */
  delete(id: string, options?: RequestOptions): Promise<boolean> {
    return apiClient.deleteWithStatus(
      `${BASE_PATH}/${encodeURIComponent(id)}`,
      options
    );
  },

  /**
   * Archive a space
   */
  archive(id: string, options?: RequestOptions): Promise<Space> {
    return apiClient.post<Space>(
      `${BASE_PATH}/${encodeURIComponent(id)}/archive`,
      null,
      options
    );
  },

  /**
   * Activate an archived space
   */
  activate(id: string, options?: RequestOptions): Promise<Space> {
    return apiClient.post<Space>(
      `${BASE_PATH}/${encodeURIComponent(id)}/activate`,
      null,
      options
    );
  },
});
