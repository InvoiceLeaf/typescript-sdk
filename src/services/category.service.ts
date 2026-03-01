/**
 * Category API Service
 * Handles all category-related API operations
 */

import type { ApiClient } from '../client';
import { RequestOptions } from '../config';
import {
  Category,
  CategoryCreateDto,
  CategoryList,
  CategoryListParams,
  CategoryUpdateDto,
} from '../types/api';

/**
 * Build space-scoped path for categories
 */
function spacePath(spaceId: string, ...segments: string[]): string {
  const base = `spaces/${encodeURIComponent(spaceId)}/categories`;
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

/**
 * Category API service
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * List categories in a space
   */
  list(
    spaceId: string,
    params?: CategoryListParams,
    options?: RequestOptions
  ): Promise<CategoryList> {
    return apiClient.get<CategoryList>(spacePath(spaceId), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  /**
   * Search categories with filters
   */
  search(
    spaceId: string,
    params: CategoryListParams,
    options?: RequestOptions
  ): Promise<CategoryList> {
    return apiClient.post<CategoryList>(
      spacePath(spaceId, 'search'),
      params,
      options
    );
  },

  /**
   * Get a single category by ID
   */
  getById(
    spaceId: string,
    categoryId: string,
    options?: RequestOptions
  ): Promise<Category> {
    return apiClient.get<Category>(spacePath(spaceId, categoryId), options);
  },

  /**
   * Create a new category
   */
  create(
    spaceId: string,
    data: CategoryCreateDto,
    options?: RequestOptions
  ): Promise<Category> {
    return apiClient.post<Category>(spacePath(spaceId), data, options);
  },

  /**
   * Update an existing category
   */
  update(
    spaceId: string,
    categoryId: string,
    data: CategoryUpdateDto,
    options?: RequestOptions
  ): Promise<Category> {
    return apiClient.put<Category>(
      spacePath(spaceId, categoryId),
      data,
      options
    );
  },

  /**
   * Delete a category (soft delete)
   */
  delete(
    spaceId: string,
    categoryId: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(spacePath(spaceId, categoryId), options);
  },

  /**
   * Batch create multiple categories
   */
  batchCreate(
    spaceId: string,
    categories: CategoryCreateDto[],
    options?: RequestOptions
  ): Promise<void> {
    return apiClient.post<void>(
      spacePath(spaceId, 'batch'),
      categories,
      options
    );
  },
});
