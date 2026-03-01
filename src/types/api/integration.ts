/**
 * Integration Types
 * Plugin integration system types
 * Matches Integration.java, IntegrationInstallation.java, and related entities
 */

import { ListParams } from './common';

// ============================================================================
// Integration Entity (Global - registered by developers)
// ============================================================================

/**
 * Integration status enum
 */
export type IntegrationStatus =
  | 'DRAFT'
  | 'PENDING_REVIEW'
  | 'PUBLISHED'
  | 'REJECTED'
  | 'DISABLED';

/**
 * Integration DTO
 * Matches IntegrationDto.java
 */
export interface Integration {
  id?: string;
  userId?: string;
  lastUpdate?: number;
  created?: number;
  deleted?: boolean;
  slug?: string;
  name?: string;
  description?: string;
  longDescription?: string;
  iconUrl?: string;
  icon?: string;
  manifestJson?: string;
  packageSource?: string;
  packageVersion?: string;
  dataAccess?: string[];
  externalAuthConfig?: string;
  rateLimit?: number;
  timeoutSeconds?: number;
  memoryMb?: number;
  authorUserId?: string;
  authorName?: string;
  authorEmail?: string;
  isPublic?: boolean;
  status?: IntegrationStatus;
  installationCount?: number;
  installCount?: number;
  avgRating?: number;
  reviewCount?: number;
  reviewFeedback?: string;
  reviewedAt?: number;
  reviewedByUserId?: string;
}

/**
 * Integration creation DTO
 * Matches IntegrationCreateDto.java
 */
export interface IntegrationCreateDto {
  slug?: string;
  name?: string;
  description?: string;
  iconUrl?: string;
  manifestJson?: string;
  packageSource?: string;
  packageVersion?: string;
  dataAccess?: string[];
  externalAuthConfig?: string;
  rateLimit?: number;
  timeoutSeconds?: number;
  memoryMb?: number;
}

/**
 * Integration update DTO
 * Matches IntegrationUpdateDto.java
 */
export interface IntegrationUpdateDto {
  name?: string;
  description?: string;
  iconUrl?: string;
  manifestJson?: string;
  packageSource?: string;
  packageVersion?: string;
  dataAccess?: string[];
  externalAuthConfig?: string;
  rateLimit?: number;
  timeoutSeconds?: number;
  memoryMb?: number;
}

/**
 * Integration list parameters
 */
export interface IntegrationListParams extends ListParams {
  status?: IntegrationStatus;
  category?: string;
  isPublic?: boolean;
  authorUserId?: string;
  search?: string;
}

/**
 * Integration list response
 */
export interface IntegrationList {
  items?: Integration[];
  params?: ListParams;
}

// ============================================================================
// Integration Installation (Per-space activation)
// ============================================================================

/**
 * Integration Installation DTO
 * Matches IntegrationInstallationDto.java
 */
export interface IntegrationInstallation {
  id?: string;
  userId?: string;
  lastUpdate?: number;
  created?: number;
  deleted?: boolean;
  integrationId?: string;
  spaceId?: string;
  configuration?: Record<string, unknown>; // Decrypted configuration as JSON object
  enabledTriggers?: string[];
  enabled?: boolean;
  executionCount?: number;
  successCount?: number;
  failureCount?: number;
  lastExecutionAt?: number;
  lastExecutionStatus?: string;
  installedByUserId?: string;
  // Rate limiting
  rateLimitCount?: number;
  rateLimitMaxRequests?: number;
  rateLimitWindowMs?: number;
  // Expanded integration details
  integration?: Integration;
  // OAuth connection statuses (populated dynamically)
  oauthConnections?: OAuthConnectionStatus[];
}

/**
 * Integration Installation creation DTO
 */
export interface IntegrationInstallationCreateDto {
  integrationId?: string;
  configuration?: Record<string, unknown>;
  enabledTriggers?: string[];
}

/**
 * Integration Installation update DTO
 */
export interface IntegrationInstallationUpdateDto {
  configuration?: Record<string, unknown>;
  enabled?: boolean;
}

/**
 * Integration Installation list parameters
 */
export interface IntegrationInstallationListParams extends ListParams {
  spaceId?: string;
  integrationId?: string;
  enabled?: boolean;
}

/**
 * Integration Installation list response
 */
export interface IntegrationInstallationList {
  items?: IntegrationInstallation[];
  params?: ListParams;
}

// ============================================================================
// Integration Execution (Audit log)
// ============================================================================

/**
 * Execution status enum
 * Matches IntegrationExecution.Status in backend
 */
export type ExecutionStatus =
  | 'PENDING'
  | 'RUNNING'
  | 'SUCCESS'
  | 'FAILED'
  | 'TIMEOUT'
  | 'RATE_LIMITED';

/**
 * Trigger type enum
 */
export type TriggerType = 'webhook' | 'event' | 'schedule' | 'user_action';

/**
 * Integration Execution DTO
 * Matches IntegrationExecutionDto.java
 */
export interface IntegrationExecution {
  id?: string;
  userId?: string;
  lastUpdate?: number;
  created?: number;
  deleted?: boolean;
  installationId?: string;
  integrationId?: string;
  spaceId?: string;
  triggerType?: string; // String in backend, not enum
  triggerId?: string;
  status?: string; // String in backend
  startedAt?: number;
  completedAt?: number;
  durationMs?: number;
  inputPayload?: string;
  outputPayload?: string;
  errorMessage?: string;
  errorType?: string;
  stackTrace?: string;
  memoryUsedMb?: number;
  apiCallCount?: number;
  externalCallCount?: number;
  logs?: string;
  runtimeInstanceId?: string;
  triggeredByUserId?: string;
  webhookId?: string;
  eventEntityId?: string;
  retryCount?: number;
  originalExecutionId?: string;
  // Related integration info (populated in wrapper)
  integrationName?: string;
  integrationSlug?: string;
  // Runtime data
  data?: Record<string, unknown>;
  refreshData?: () => Promise<void>;
}

/**
 * Integration Execution list parameters
 */
export interface IntegrationExecutionListParams extends ListParams {
  installationId?: string;
  spaceId?: string;
  status?: ExecutionStatus;
  triggerType?: TriggerType;
  startDate?: number;
  endDate?: number;
}

/**
 * Integration Execution list response
 */
export interface IntegrationExecutionList {
  items?: IntegrationExecution[];
  params?: ListParams;
}

// ============================================================================
// Integration Webhook (External webhook endpoints)
// ============================================================================

/**
 * Integration Webhook DTO
 * Matches IntegrationWebhookDto.java
 */
export interface IntegrationWebhook {
  id?: string;
  userId?: string;
  lastUpdate?: number;
  created?: number;
  deleted?: boolean;
  installationId?: string;
  endpointId?: string;
  triggerId?: string;
  signatureAlgorithm?: string;
  signatureHeader?: string;
  enabled?: boolean;
  callCount?: number;
  successCount?: number;
  failureCount?: number;
  lastCalledAt?: number;
  lastCallStatus?: string;
  lastErrorMessage?: string;
  description?: string;
  // Generated full webhook URL
  webhookUrl?: string;
}

/**
 * Integration Webhook list parameters
 */
export interface IntegrationWebhookListParams extends ListParams {
  installationId?: string;
  spaceId?: string;
  enabled?: boolean;
}

/**
 * Integration Webhook list response
 */
export interface IntegrationWebhookList {
  items?: IntegrationWebhook[];
  params?: ListParams;
}

// ============================================================================
// OAuth Connection Types
// ============================================================================

/**
 * OAuth connection status
 * Matches IntegrationInstallationDto.OAuthConnectionStatus in backend
 */
export interface OAuthConnectionStatus {
  provider?: string;
  connected?: boolean;
  externalAccountId?: string;
  externalAccountName?: string;
  expiresAt?: number;
  needsRefresh?: boolean;
}

/**
 * OAuth authorize response
 */
export interface OAuthAuthorizeResponse {
  authorizeUrl?: string;
  state?: string;
}

/**
 * API Key request
 */
export interface ApiKeyRequest {
  apiKey?: string;
}

// ============================================================================
// Manifest Types (parsed from manifestJson)
// ============================================================================

/**
 * Parsed integration manifest
 */
export interface IntegrationManifest {
  id?: string;
  name?: string;
  version?: string;
  dataAccess?: string[];
  externalAuth?: ExternalAuthConfig[];
  triggers?: TriggerDefinition[];
  actions?: ActionDefinition[];
  pages?: PageDefinition[];
  exports?: ExportDefinition[];
  configSchema?: JsonSchema;
}

/**
 * External auth configuration
 */
export interface ExternalAuthConfig {
  provider?: string;
  type?: 'oauth2' | 'oauth2.1' | 'api_key';
  oauth?: {
    authorizeUrl?: string;
    tokenUrl?: string;
    scopes?: string[];
    pkceRequired?: boolean;
  };
  apiKey?: {
    headerName?: string;
    prefix?: string;
  };
}

/**
 * Trigger definition
 */
export interface TriggerDefinition {
  id?: string;
  name?: string;
  description?: string;
  type?: TriggerType;
  event?: string;
  events?: string[];
  schedule?: string;
  handler?: string;
  configurable?: boolean;
  inputSchema?: JsonSchema;
}

/**
 * Action definition
 */
export interface ActionDefinition {
  id?: string;
  name?: string;
  description?: string;
  handler?: string;
  inputSchema?: JsonSchema;
  outputSchema?: JsonSchema;
}

/**
 * Page definition
 */
export interface PageDefinition {
  id?: string;
  name?: string;
  title?: string;
  description?: string;
  route?: string;
  layout?: PageLayout;
  dataSource?: string;
}

/**
 * Page layout
 */
export interface PageLayout {
  type?: 'dashboard' | 'form' | 'table';
  widgets?: Widget[];
  columns?: number;
}

/**
 * Widget types
 */
export type Widget =
  | MetricWidget
  | ChartWidget
  | TableWidget
  | FormWidget
  | ActionButtonWidget
  | TextWidget
  | AlertWidget;

export interface BaseWidget {
  id?: string;
  type?: string;
  title?: string;
  description?: string;
  gridColumn?: string;
  gridRow?: string;
}

export interface MetricWidget extends BaseWidget {
  type: 'metric';
  value?: string | number;
  format?: 'number' | 'currency' | 'percentage';
  currency?: string;
  trend?: {
    direction?: 'up' | 'down' | 'neutral';
    value?: number;
    label?: string;
  };
  icon?: string;
  color?: string;
}

export interface ChartWidget extends BaseWidget {
  type: 'chart';
  chartType?: 'line' | 'bar' | 'pie' | 'donut' | 'area';
  dataSource?: string;
  xField?: string;
  yField?: string;
  series?: ChartSeries[];
}

export interface ChartSeries {
  name?: string;
  dataKey?: string;
  color?: string;
}

export interface TableWidget extends BaseWidget {
  type: 'table';
  dataSource?: string;
  columns?: TableColumn[];
  actions?: TableAction[];
  pagination?: boolean;
  search?: boolean;
}

export interface TableColumn {
  key?: string;
  label?: string;
  sortable?: boolean;
  format?: string;
}

export interface TableAction {
  id?: string;
  label?: string;
  icon?: string;
  handler?: string;
}

export interface FormWidget extends BaseWidget {
  type: 'form';
  schema?: JsonSchema;
  submitAction?: string;
  submitLabel?: string;
}

export interface ActionButtonWidget extends BaseWidget {
  type: 'action' | 'actionButton';
  actionId?: string;
  label?: string;
  icon?: string;
  variant?: 'primary' | 'secondary' | 'danger' | 'outline';
  confirmMessage?: string;
  disabled?: boolean;
}

export interface TextWidget extends BaseWidget {
  type: 'text';
  content?: string;
  markdown?: boolean;
  format?: 'plain' | 'markdown' | 'html';
}

export interface AlertWidget extends BaseWidget {
  type: 'alert';
  severity?: 'info' | 'warning' | 'error' | 'success';
  alertType?: 'info' | 'warning' | 'error' | 'success';
  message?: string;
  dismissible?: boolean;
}

/**
 * Export definition
 */
export interface ExportDefinition {
  id?: string;
  name?: string;
  format?: 'csv' | 'xml' | 'json' | 'pdf' | 'xlsx';
  handler?: string;
}

/**
 * JSON Schema (simplified)
 */
export interface JsonSchema {
  type?: string;
  title?: string;
  description?: string;
  properties?: Record<string, JsonSchemaProperty>;
  required?: string[];
}

export interface JsonSchemaProperty {
  type?: string;
  title?: string;
  description?: string;
  default?: unknown;
  enum?: unknown[];
  enumNames?: string[];
  format?: string;
  minimum?: number;
  maximum?: number;
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  items?: JsonSchemaProperty;
  properties?: Record<string, JsonSchemaProperty>;
  required?: string[];
}
