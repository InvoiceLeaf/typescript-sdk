/**
 * Tag API Service
 * Handles all tag-related API operations
 */

import type { ApiClient } from '../client';
import { RequestOptions } from '../config';
import {
  Tag,
  TagCreateDto,
  TagList,
  TagListParams,
  TagUpdateDto,
} from '../types/api';

/**
 * Build space-scoped path for tags
 */
function spacePath(spaceId: string, ...segments: string[]): string {
  const base = `spaces/${encodeURIComponent(spaceId)}/tags`;
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

/**
 * Tag API service
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * List tags in a space
   */
  list(
    spaceId: string,
    params?: TagListParams,
    options?: RequestOptions
  ): Promise<TagList> {
    return apiClient.get<TagList>(spacePath(spaceId), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  /**
   * Search tags with filters
   */
  search(
    spaceId: string,
    params: TagListParams,
    options?: RequestOptions
  ): Promise<TagList> {
    return apiClient.post<TagList>(
      spacePath(spaceId, 'search'),
      params,
      options
    );
  },

  /**
   * Get a single tag by ID
   */
  getById(
    spaceId: string,
    tagId: string,
    options?: RequestOptions
  ): Promise<Tag> {
    return apiClient.get<Tag>(spacePath(spaceId, tagId), options);
  },

  /**
   * Create a new tag
   */
  create(
    spaceId: string,
    data: TagCreateDto,
    options?: RequestOptions
  ): Promise<Tag> {
    return apiClient.post<Tag>(spacePath(spaceId), data, options);
  },

  /**
   * Update an existing tag
   */
  update(
    spaceId: string,
    tagId: string,
    data: TagUpdateDto,
    options?: RequestOptions
  ): Promise<Tag> {
    return apiClient.put<Tag>(spacePath(spaceId, tagId), data, options);
  },

  /**
   * Delete a tag (soft delete)
   */
  delete(
    spaceId: string,
    tagId: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(spacePath(spaceId, tagId), options);
  },

  /**
   * Batch create multiple tags
   */
  batchCreate(
    spaceId: string,
    tags: TagCreateDto[],
    options?: RequestOptions
  ): Promise<void> {
    return apiClient.post<void>(spacePath(spaceId, 'batch'), tags, options);
  },
});
