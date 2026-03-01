/**
 * Integration OAuth API Service
 * Handles OAuth connections for integration external services
 */

import type { ApiClient } from '../client';
import { RequestOptions } from '../config';
import { OAuthConnectionStatus, OAuthAuthorizeResponse } from '../types/api';

/**
 * Build space-scoped path for OAuth
 */
function oauthPath(
  spaceId: string,
  installationId: string,
  ...segments: string[]
): string {
  const base = `spaces/${encodeURIComponent(spaceId)}/integrations/${encodeURIComponent(installationId)}/oauth`;
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

/**
 * Integration OAuth API service
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * Get OAuth authorization URL for connecting external service
   */
  getAuthorizeUrl(
    spaceId: string,
    installationId: string,
    provider: string,
    redirectUri: string,
    options?: RequestOptions
  ): Promise<OAuthAuthorizeResponse> {
    return apiClient.get<OAuthAuthorizeResponse>(
      oauthPath(spaceId, installationId, provider, 'authorize'),
      {
        ...options,
        params: { redirectUri },
      }
    );
  },

  /**
   * Handle OAuth callback and exchange code for tokens
   */
  handleCallback(
    spaceId: string,
    installationId: string,
    provider: string,
    code: string,
    state: string,
    redirectUri: string,
    options?: RequestOptions
  ): Promise<OAuthConnectionStatus> {
    return apiClient.post<OAuthConnectionStatus>(
      oauthPath(spaceId, installationId, provider, 'callback'),
      { code, state, redirectUri },
      options
    );
  },

  /**
   * Get OAuth connection status for a provider
   */
  getStatus(
    spaceId: string,
    installationId: string,
    provider: string,
    options?: RequestOptions
  ): Promise<OAuthConnectionStatus> {
    return apiClient.get<OAuthConnectionStatus>(
      oauthPath(spaceId, installationId, provider, 'status'),
      options
    );
  },

  /**
   * Disconnect OAuth provider
   */
  disconnect(
    spaceId: string,
    installationId: string,
    provider: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(
      oauthPath(spaceId, installationId, provider),
      options
    );
  },

  /**
   * Store API key for a provider
   */
  storeApiKey(
    spaceId: string,
    installationId: string,
    provider: string,
    apiKey: string,
    options?: RequestOptions
  ): Promise<OAuthConnectionStatus> {
    return apiClient.post<OAuthConnectionStatus>(
      oauthPath(spaceId, installationId, provider, 'api-key'),
      { apiKey },
      options
    );
  },
});
