/**
 * Integration marketplace types.
 *
 * These are hand-maintained rather than generated from `openapi.json`: the
 * backend's `IntegrationApi` is annotated `@Hidden`, so its schemas never reach
 * the OpenAPI document. Keep these in sync with
 * `core/dtos/data/integration/Integration{,Create,Update}Dto.java`.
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
  page?: number;
  limit?: number;
}
