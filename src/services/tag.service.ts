/**
 * Tag API Service
 */

import type { ApiClient } from '../client';
import type { RequestOptions } from '../config';
import type {
  ListQuery,
  Tag,
  TagCreateDto,
  TagList,
  TagListParams,
  TagUpdateDto,
} from '../types/api';

function spacePath(spaceId: string, ...segments: string[]): string {
  const base = `spaces/${encodeURIComponent(spaceId)}/tags`;
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

export const create = (apiClient: ApiClient) => ({
  list(
    spaceId: string,
    params?: ListQuery,
    options?: RequestOptions
  ): Promise<Tag[]> {
    return apiClient.get<Tag[]>(spacePath(spaceId), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  search(
    spaceId: string,
    params: TagListParams,
    options?: RequestOptions
  ): Promise<TagList> {
    return apiClient.post<TagList>(spacePath(spaceId, 'search'), params, options);
  },

  getById(spaceId: string, tagId: string, options?: RequestOptions): Promise<Tag> {
    return apiClient.get<Tag>(spacePath(spaceId, tagId), options);
  },

  create(
    spaceId: string,
    data: TagCreateDto,
    options?: RequestOptions
  ): Promise<Tag> {
    return apiClient.post<Tag>(spacePath(spaceId), data, options);
  },

  update(
    spaceId: string,
    tagId: string,
    data: TagUpdateDto,
    options?: RequestOptions
  ): Promise<Tag> {
    return apiClient.put<Tag>(spacePath(spaceId, tagId), data, options);
  },

  delete(
    spaceId: string,
    tagId: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(spacePath(spaceId, tagId), options);
  },
});
