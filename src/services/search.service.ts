/**
 * Search API Service
 * The global search of a space: documents and companies in one request.
 */

import type { ApiClient } from '../client';
import type { RequestOptions } from '../config';
import type { SearchResult } from '../types/api';

/**
 * Search API service
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * The best documents and companies for a query (at least 2 characters).
   * When no document contains the words, the documents closest in meaning
   * are returned and `semantic` is true.
   * @param limit Hits per type, 1 to 10 (default 5)
   */
  search(
    spaceId: string,
    query: string,
    limit = 5,
    options?: RequestOptions
  ): Promise<SearchResult> {
    return apiClient.get<SearchResult>(`spaces/${encodeURIComponent(spaceId)}/search`, {
      ...options,
      params: { q: query, limit },
    });
  },
});
