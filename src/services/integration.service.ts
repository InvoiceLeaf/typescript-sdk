/**
 * Integration API Service
 * Handles all integration marketplace-related API operations
 */

import type { ApiClient } from '../client';
import { RequestOptions } from '../config';
import {
  Integration,
  IntegrationCreateDto,
  IntegrationUpdateDto,
  IntegrationList,
  IntegrationListParams,
} from '../types/api';

/**
 * Build path for integrations
 */
function integrationPath(...segments: string[]): string {
  const base = 'integrations';
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

/**
 * Build path for admin integrations
 */
function adminPath(...segments: string[]): string {
  const base = 'integrations/admin';
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

/**
 * Integration API service
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * List available integrations (public + user's own)
   */
  list(
    params?: IntegrationListParams,
    options?: RequestOptions
  ): Promise<IntegrationList> {
    return apiClient.get<IntegrationList>(integrationPath(), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  /**
   * Get a single integration by ID
   */
  getById(
    integrationId: string,
    options?: RequestOptions
  ): Promise<Integration> {
    return apiClient.get<Integration>(integrationPath(integrationId), options);
  },

  /**
   * Get a single integration by slug
   */
  getBySlug(slug: string, options?: RequestOptions): Promise<Integration> {
    return apiClient.get<Integration>(integrationPath('slug', slug), options);
  },

  /**
   * Get the full manifest for an integration
   */
  getManifest(
    integrationId: string,
    options?: RequestOptions
  ): Promise<string> {
    return apiClient.get<string>(
      integrationPath(integrationId, 'manifest'),
      options
    );
  },

  /**
   * Create a new integration (developer)
   */
  create(
    data: IntegrationCreateDto,
    options?: RequestOptions
  ): Promise<Integration> {
    return apiClient.post<Integration>(integrationPath(), data, options);
  },

  /**
   * Update an existing integration (developer)
   */
  update(
    integrationId: string,
    data: IntegrationUpdateDto,
    options?: RequestOptions
  ): Promise<Integration> {
    return apiClient.put<Integration>(
      integrationPath(integrationId),
      data,
      options
    );
  },

  /**
   * Delete an integration (developer)
   */
  delete(integrationId: string, options?: RequestOptions): Promise<boolean> {
    return apiClient.deleteWithStatus(integrationPath(integrationId), options);
  },

  /**
   * Submit integration for public review
   */
  submitForReview(
    integrationId: string,
    options?: RequestOptions
  ): Promise<Integration> {
    return apiClient.post<Integration>(
      integrationPath(integrationId, 'submit-review'),
      {},
      options
    );
  },

  /**
   * Refresh manifest from npm package
   * Fetches the latest manifest.json from the configured npm package source
   */
  refreshManifest(
    integrationId: string,
    options?: RequestOptions
  ): Promise<Integration> {
    return apiClient.post<Integration>(
      integrationPath(integrationId, 'refresh-manifest'),
      {},
      options
    );
  },

  // ============================================================================
  // Admin Operations
  // ============================================================================

  /**
   * List all integrations with optional filtering (admin only)
   */
  adminList(
    params?: IntegrationListParams,
    options?: RequestOptions
  ): Promise<IntegrationList> {
    return apiClient.get<IntegrationList>(adminPath(), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  /**
   * List integrations pending review (admin only)
   */
  listPending(
    params?: IntegrationListParams,
    options?: RequestOptions
  ): Promise<IntegrationList> {
    return apiClient.get<IntegrationList>(adminPath('pending'), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  /**
   * Approve an integration for public listing (admin only)
   */
  approve(
    integrationId: string,
    options?: RequestOptions
  ): Promise<Integration> {
    return apiClient.post<Integration>(
      adminPath(integrationId, 'approve'),
      {},
      options
    );
  },

  /**
   * Reject an integration (admin only)
   */
  reject(
    integrationId: string,
    reason: string,
    options?: RequestOptions
  ): Promise<Integration> {
    return apiClient.post<Integration>(
      `${adminPath(integrationId, 'reject')}?reason=${encodeURIComponent(reason)}`,
      {},
      options
    );
  },

  /**
   * Disable a published integration (admin only)
   */
  disable(
    integrationId: string,
    options?: RequestOptions
  ): Promise<Integration> {
    return apiClient.post<Integration>(
      adminPath(integrationId, 'disable'),
      {},
      options
    );
  },
});
