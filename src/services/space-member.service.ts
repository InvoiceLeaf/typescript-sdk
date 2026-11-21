/**
 * Space Member API Service
 * Handles space member management operations
 */

import type { ApiClient } from '../client';
import { RequestOptions } from '../config';
import {
  MemberList,
  SpaceMember,
  SpaceMemberCreateDto,
  SpaceMemberList,
  SpaceMemberListParams,
  SpaceMemberListQuery,
  SpaceMemberUpdateDto,
} from '../types/api';

/**
 * Build space-scoped path
 */
function spacePath(spaceId: string, ...segments: string[]): string {
  const base = `spaces/${encodeURIComponent(spaceId)}/members`;
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

/**
 * Space Member API service
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * List members of a space
   */
  list(
    spaceId: string,
    params?: SpaceMemberListQuery,
    options?: RequestOptions
  ): Promise<SpaceMemberList> {
    return apiClient.get<SpaceMemberList>(spacePath(spaceId), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  /**
   * Search members with filters
   */
  search(
    spaceId: string,
    params: SpaceMemberListParams,
    options?: RequestOptions
  ): Promise<SpaceMemberList> {
    return apiClient.post<SpaceMemberList>(
      spacePath(spaceId, 'list'),
      params,
      options
    );
  },

  /**
   * Get a single member by ID
   */
  getById(
    spaceId: string,
    memberId: string,
    options?: RequestOptions
  ): Promise<SpaceMember> {
    return apiClient.get<SpaceMember>(spacePath(spaceId, memberId), options);
  },

  /**
   * Add a member to a space
   */
  create(
    spaceId: string,
    data: SpaceMemberCreateDto,
    options?: RequestOptions
  ): Promise<SpaceMember> {
    return apiClient.post<SpaceMember>(spacePath(spaceId), data, options);
  },

  /**
   * Update a space member
   */
  update(
    spaceId: string,
    memberId: string,
    data: SpaceMemberUpdateDto,
    options?: RequestOptions
  ): Promise<SpaceMember> {
    return apiClient.put<SpaceMember>(
      spacePath(spaceId, memberId),
      data,
      options
    );
  },

  /**
   * Remove a member from a space
   */
  delete(
    spaceId: string,
    memberId: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(spacePath(spaceId, memberId), options);
  },

  /**
   * Get colleagues (users sharing spaces with current user)
   */
  getColleagues(
    params?: { spaceId?: string; deleted?: boolean; withoutMe?: boolean },
    options?: RequestOptions
  ): Promise<MemberList> {
    return apiClient.get<MemberList>('spaces/colleagues', {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },
});
