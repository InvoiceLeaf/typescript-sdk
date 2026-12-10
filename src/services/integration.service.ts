/**
 * Integration API Service
 *
 * Covers the integration marketplace endpoints (`/v1/integrations`, reached via
 * the client's `/v1/` base URL) used to
 * register and maintain plugin packages. Authenticates with any credential the
 * client is configured with, including an `il_`-prefixed API key.
 */

import type { ApiClient } from '../client';
import type { RequestOptions } from '../config';
import type {
  Integration,
  IntegrationCreateDto,
  IntegrationList,
  IntegrationListParams,
  IntegrationUpdateDto,
  IntegrationVersionSubmitDto,
} from '../types/integration';

const BASE = 'integrations';

function path(...segments: string[]): string {
  return segments.length > 0
    ? `${BASE}/${segments.map(encodeURIComponent).join('/')}`
    : BASE;
}

export const create = (apiClient: ApiClient) => ({
  /**
   * Lists published integrations plus the caller's own (any status).
   */
  list(
    params?: IntegrationListParams,
    options?: RequestOptions
  ): Promise<IntegrationList> {
    return apiClient.get<IntegrationList>(BASE, {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  getById(id: string, options?: RequestOptions): Promise<Integration> {
    return apiClient.get<Integration>(path(id), options);
  },

  getBySlug(slug: string, options?: RequestOptions): Promise<Integration> {
    return apiClient.get<Integration>(path('slug', slug), options);
  },

  /**
   * Returns the stored manifest as a raw JSON string.
   */
  getManifest(id: string, options?: RequestOptions): Promise<string> {
    return apiClient.get<string>(path(id, 'manifest'), options);
  },

  /**
   * Creates an integration owned by the caller. Starts in DRAFT status.
   */
  create(
    data: IntegrationCreateDto,
    options?: RequestOptions
  ): Promise<Integration> {
    return apiClient.post<Integration>(BASE, data, options);
  },

  /**
   * Updates an integration. On a PUBLISHED or DISABLED integration only a
   * platform admin may change `packageSource`, `packageVersion` or `iconUrl`;
   * the author submits those with {@link submitUpdate} instead.
   */
  update(
    id: string,
    data: IntegrationUpdateDto,
    options?: RequestOptions
  ): Promise<Integration> {
    return apiClient.put<Integration>(path(id), data, options);
  },

  delete(id: string, options?: RequestOptions): Promise<boolean> {
    return apiClient.deleteWithStatus(path(id), options);
  },

  submitForReview(id: string, options?: RequestOptions): Promise<Integration> {
    return apiClient.post<Integration>(path(id, 'submit-review'), undefined, options);
  },

  /**
   * Re-fetches `manifest.json` from the configured package source, so a
   * freshly published npm version becomes the one the platform serves.
   */
  refreshManifest(id: string, options?: RequestOptions): Promise<Integration> {
    return apiClient.post<Integration>(path(id, 'refresh-manifest'), undefined, options);
  },

  /**
   * Submits a new npm package, exact version or icon for a PUBLISHED
   * integration. It waits in the `pending*` fields until a platform admin
   * approves it; the live version stays in use until then. Submitting again
   * replaces the pending update. Author or admin.
   */
  submitUpdate(
    id: string,
    data: IntegrationVersionSubmitDto,
    options?: RequestOptions
  ): Promise<Integration> {
    return apiClient.post<Integration>(path(id, 'submit-update'), data, options);
  },

  /**
   * Withdraws the update waiting for approval. Author or admin.
   */
  withdrawUpdate(id: string, options?: RequestOptions): Promise<Integration> {
    return apiClient.post<Integration>(path(id, 'withdraw-update'), undefined, options);
  },
});
