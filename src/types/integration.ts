/**
 * Integration marketplace types.
 *
 * These are hand-maintained rather than generated from `openapi.json`: the
 * backend's `IntegrationApi` is annotated `@Hidden`, so its schemas never reach
 * the OpenAPI document. Keep these in sync with
 * `core/dtos/data/integration/Integration{,Create,Update,VersionSubmit}Dto.java`.
 */

export type IntegrationStatus =
  | 'DRAFT'
  | 'PENDING_REVIEW'
  | 'PUBLISHED'
  | 'REJECTED'
  | 'DISABLED';

export interface Integration {
  id: string;
  userId?: string;
  lastUpdate?: number;
  created?: number;
  deleted?: boolean;

  slug: string;
  name: string;
  description?: string;
  iconUrl?: string;
  version?: string;
  manifestJson?: string;
  packageSource?: string;
  packageVersion?: string;
  dataAccess?: string[];
  externalAuthConfig?: string;
  rateLimit?: number;
  timeoutSeconds?: number;
  memoryMb?: number;

  authorUserId?: string;
  isPublic?: boolean;
  status?: IntegrationStatus;
  reviewFeedback?: string;
  reviewedAt?: number;
  reviewedByUserId?: string;
  installationCount?: number;

  /**
   * A new version of a published integration waiting for admin approval
   * (see `integrations.submitUpdate`). The live `packageSource`,
   * `packageVersion` and `iconUrl` stay in use until it is approved; all five
   * fields are empty when nothing is pending.
   */
  pendingPackageSource?: string;
  pendingPackageVersion?: string;
  pendingIconUrl?: string;
  /** Epoch milliseconds of the submission. */
  pendingSubmittedAt?: number;
  pendingSubmittedByUserId?: string;

  authorName?: string;
  authorEmail?: string;
  requiredPlan?: string;
}

export interface IntegrationCreateDto {
  slug: string;
  name: string;
  description?: string;
  iconUrl?: string;
  version?: string;
  manifestJson?: string;
  packageSource?: string;
  packageVersion?: string;
  dataAccess?: string[];
  externalAuthConfig?: string;
  rateLimit?: number;
  timeoutSeconds?: number;
  memoryMb?: number;
}

export interface IntegrationUpdateDto {
  name?: string;
  description?: string;
  iconUrl?: string;
  version?: string;
  manifestJson?: string;
  packageSource?: string;
  packageVersion?: string;
  dataAccess?: string[];
  externalAuthConfig?: string;
  rateLimit?: number;
  timeoutSeconds?: number;
  memoryMb?: number;
  requiredPlan?: string;
}

/**
 * A new version of a published integration, submitted by its author for
 * admin approval. Only these review-locked fields can change this way.
 */
export interface IntegrationVersionSubmitDto {
  /** npm package name; leave out to keep the live package. */
  packageSource?: string;
  /** Exact npm version such as 1.2.3 (no range or tag). */
  packageVersion: string;
  /** Leave out to keep the live icon. */
  iconUrl?: string;
}

export interface IntegrationList {
  items: Integration[];
  total?: number;
  page?: number;
  limit?: number;
  hasMore?: boolean;
}

export interface IntegrationListParams {
  category?: string;
  status?: string;
  search?: string;
  /** 1-based; 0 is treated as 1. */
  page?: number;
  limit?: number;
  /** Only the caller's own integrations (any status), not the public catalogue. */
  own?: boolean;
}
