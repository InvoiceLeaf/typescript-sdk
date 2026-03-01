/**
 * Integration Installation API Service
 * Handles all integration installation-related API operations (per-space)
 */

import type { ApiClient } from '../client';
import { RequestOptions } from '../config';
import {
  IntegrationInstallation,
  IntegrationInstallationCreateDto,
  IntegrationInstallationUpdateDto,
  IntegrationInstallationList,
  IntegrationInstallationListParams,
  IntegrationExecution,
  IntegrationExecutionList,
  IntegrationExecutionListParams,
  IntegrationWebhook,
  IntegrationWebhookList,
  IntegrationWebhookListParams,
} from '../types/api';

/**
 * Build space-scoped path for installations
 */
function spacePath(spaceId: string, ...segments: string[]): string {
  const base = `spaces/${encodeURIComponent(spaceId)}/integrations`;
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

/**
 * Integration Installation API service
 */
export const create = (apiClient: ApiClient) => ({
  // ============================================================================
  // Installation CRUD
  // ============================================================================

  /**
   * List installed integrations in a space
   */
  list(
    spaceId: string,
    params?: IntegrationInstallationListParams,
    options?: RequestOptions
  ): Promise<IntegrationInstallationList> {
    return apiClient.get<IntegrationInstallationList>(spacePath(spaceId), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  /**
   * Get a single installation by ID
   */
  getById(
    spaceId: string,
    installationId: string,
    options?: RequestOptions
  ): Promise<IntegrationInstallation> {
    return apiClient.get<IntegrationInstallation>(
      spacePath(spaceId, installationId),
      options
    );
  },

  /**
   * Install an integration to a space
   */
  install(
    spaceId: string,
    data: IntegrationInstallationCreateDto,
    options?: RequestOptions
  ): Promise<IntegrationInstallation> {
    return apiClient.post<IntegrationInstallation>(
      spacePath(spaceId),
      data,
      options
    );
  },

  /**
   * Update installation configuration
   */
  update(
    spaceId: string,
    installationId: string,
    data: IntegrationInstallationUpdateDto,
    options?: RequestOptions
  ): Promise<IntegrationInstallation> {
    return apiClient.put<IntegrationInstallation>(
      spacePath(spaceId, installationId),
      data,
      options
    );
  },

  /**
   * Enable or disable an installation
   */
  setEnabled(
    spaceId: string,
    installationId: string,
    enabled: boolean,
    options?: RequestOptions
  ): Promise<IntegrationInstallation> {
    return apiClient.put<IntegrationInstallation>(
      spacePath(spaceId, installationId, 'status'),
      undefined,
      { ...options, params: { enabled } }
    );
  },

  /**
   * Update enabled triggers
   */
  updateTriggers(
    spaceId: string,
    installationId: string,
    triggers: string[],
    options?: RequestOptions
  ): Promise<IntegrationInstallation> {
    return apiClient.put<IntegrationInstallation>(
      spacePath(spaceId, installationId, 'triggers'),
      triggers,
      options
    );
  },

  /**
   * Uninstall an integration from a space
   */
  uninstall(
    spaceId: string,
    installationId: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(
      spacePath(spaceId, installationId),
      options
    );
  },

  // ============================================================================
  // Actions
  // ============================================================================

  /**
   * Trigger an action on an installation
   */
  triggerAction(
    spaceId: string,
    installationId: string,
    actionId: string,
    inputData?: Record<string, unknown>,
    options?: RequestOptions
  ): Promise<IntegrationExecution> {
    return apiClient.post<IntegrationExecution>(
      spacePath(spaceId, installationId, 'actions', actionId),
      inputData ?? {},
      options
    );
  },

  // ============================================================================
  // Executions
  // ============================================================================

  /**
   * List execution history for an installation
   */
  listExecutions(
    spaceId: string,
    installationId: string,
    params?: IntegrationExecutionListParams,
    options?: RequestOptions
  ): Promise<IntegrationExecutionList> {
    return apiClient.get<IntegrationExecutionList>(
      spacePath(spaceId, installationId, 'executions'),
      {
        ...options,
        params: params as Record<string, string | number | boolean>,
      }
    );
  },

  /**
   * Get a single execution by ID
   */
  getExecution(
    spaceId: string,
    installationId: string,
    executionId: string,
    options?: RequestOptions
  ): Promise<IntegrationExecution> {
    return apiClient.get<IntegrationExecution>(
      spacePath(spaceId, installationId, 'executions', executionId),
      options
    );
  },

  /**
   * Get execution logs
   */
  getExecutionLogs(
    spaceId: string,
    installationId: string,
    executionId: string,
    options?: RequestOptions
  ): Promise<string> {
    return apiClient.get<string>(
      spacePath(spaceId, installationId, 'executions', executionId, 'logs'),
      options
    );
  },

  // ============================================================================
  // Webhooks
  // ============================================================================

  /**
   * List webhooks for an installation
   */
  listWebhooks(
    spaceId: string,
    installationId: string,
    params?: IntegrationWebhookListParams,
    options?: RequestOptions
  ): Promise<IntegrationWebhookList> {
    return apiClient.get<IntegrationWebhookList>(
      spacePath(spaceId, installationId, 'webhooks'),
      {
        ...options,
        params: params as Record<string, string | number | boolean>,
      }
    );
  },

  /**
   * Get a single webhook by ID
   */
  getWebhook(
    spaceId: string,
    installationId: string,
    webhookId: string,
    options?: RequestOptions
  ): Promise<IntegrationWebhook> {
    return apiClient.get<IntegrationWebhook>(
      spacePath(spaceId, installationId, 'webhooks', webhookId),
      options
    );
  },

  /**
   * Enable or disable a webhook
   */
  setWebhookEnabled(
    spaceId: string,
    installationId: string,
    webhookId: string,
    enabled: boolean,
    options?: RequestOptions
  ): Promise<IntegrationWebhook> {
    return apiClient.put<IntegrationWebhook>(
      spacePath(spaceId, installationId, 'webhooks', webhookId, 'status'),
      { enabled },
      options
    );
  },

  /**
   * Regenerate webhook secret
   */
  regenerateWebhookSecret(
    spaceId: string,
    installationId: string,
    webhookId: string,
    options?: RequestOptions
  ): Promise<IntegrationWebhook> {
    return apiClient.post<IntegrationWebhook>(
      spacePath(spaceId, installationId, 'webhooks', webhookId, 'regenerate'),
      {},
      options
    );
  },
});
