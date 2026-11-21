/**
 * Category API Service
 */

import type { ApiClient } from '../client';
import type { RequestOptions } from '../config';
import type {
  Category,
  CategoryCreateDto,
  CategoryList,
  CategoryListParams,
  ListQuery,
  CategoryUpdateDto,
} from '../types/api';

function spacePath(spaceId: string, ...segments: string[]): string {
  const base = `spaces/${encodeURIComponent(spaceId)}/categories`;
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

export const create = (apiClient: ApiClient) => ({
  list(
    spaceId: string,
    params?: ListQuery,
    options?: RequestOptions
  ): Promise<Category[]> {
    return apiClient.get<Category[]>(spacePath(spaceId), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  search(
    spaceId: string,
    params: CategoryListParams,
    options?: RequestOptions
  ): Promise<CategoryList> {
    return apiClient.post<CategoryList>(spacePath(spaceId, 'search'), params, options);
  },

  getById(
    spaceId: string,
    categoryId: string,
    options?: RequestOptions
  ): Promise<Category> {
    return apiClient.get<Category>(spacePath(spaceId, categoryId), options);
  },

  create(
    spaceId: string,
    data: CategoryCreateDto,
    options?: RequestOptions
  ): Promise<Category> {
    return apiClient.post<Category>(spacePath(spaceId), data, options);
  },

  update(
    spaceId: string,
    categoryId: string,
    data: CategoryUpdateDto,
    options?: RequestOptions
  ): Promise<Category> {
    return apiClient.put<Category>(spacePath(spaceId, categoryId), data, options);
  },

  delete(
    spaceId: string,
    categoryId: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(spacePath(spaceId, categoryId), options);
  },
});
