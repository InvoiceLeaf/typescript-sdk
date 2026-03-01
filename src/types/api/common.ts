/**
 * Common API Types
 * Shared types used across all API operations
 * Matches backend ListParams.java, QuickSummary.java, FileResponse.java
 */

/**
 * List parameters for paginated requests
 * Matches ListParams.java
 */
export interface ListParams {
  search?: string;
  sort?: string;
  order?: string;
  count?: number;
  page?: number;
  limit?: number;
}

/**
 * Generic paginated list response
 * Matches backend list response pattern (items + params)
 */
export interface PaginatedList<T> {
  items: T[];
  params?: ListParams;
}

/**
 * Quick summary statistics
 * Matches QuickSummary.java
 */
export interface QuickSummary {
  dayCount?: number;
  weekCount?: number;
  monthCount?: number;
}

/**
 * File response for downloads
 * Matches FileResponse.java
 */
export interface FileResponse {
  name?: string;
  url?: string;
  bytes?: ArrayBuffer;
}
