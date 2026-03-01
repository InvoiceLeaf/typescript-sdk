/**
 * OAuth 2.1 API Service
 * Handles OAuth authorization and consent operations
 */

import type { ApiClient } from '../client';
import { RequestOptions } from '../config';
import {
  OAuthAuthorizeParams,
  OAuthConsentRequest,
  OAuthConsentSubmission,
  OAuthAuthorizedAppList,
} from '../types/api';

const BASE_PATH = 'oauth2';

export const create = (apiClient: ApiClient) => ({
  async authorize(
    params: OAuthAuthorizeParams,
    options?: RequestOptions
  ): Promise<OAuthConsentRequest> {
    const queryParams: Record<string, string> = {
      response_type: params.response_type,
      client_id: params.client_id,
      redirect_uri: params.redirect_uri,
      code_challenge: params.code_challenge,
      code_challenge_method: params.code_challenge_method,
    };

    if (params.scope) {
      queryParams.scope = params.scope;
    }
    if (params.state) {
      queryParams.state = params.state;
    }
    if (params.nonce) {
      queryParams.nonce = params.nonce;
    }

    return apiClient.get<OAuthConsentRequest>(`${BASE_PATH}/authorize`, {
      ...options,
      params: queryParams,
    });
  },

  async submitConsent(
    data: OAuthConsentSubmission,
    options?: RequestOptions
  ): Promise<void> {
    const formBody = new URLSearchParams();
    formBody.append('client_id', data.client_id);
    formBody.append('redirect_uri', data.redirect_uri);
    formBody.append('scope', data.scope);
    formBody.append('code_challenge', data.code_challenge);
    formBody.append('code_challenge_method', data.code_challenge_method);
    formBody.append('decision', data.decision);

    if (data.state) {
      formBody.append('state', data.state);
    }
    if (data.nonce) {
      formBody.append('nonce', data.nonce);
    }

    await apiClient.post<void>(`${BASE_PATH}/authorize/consent`, formBody.toString(), {
      ...options,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        ...options?.headers,
      },
    });
  },

  buildDenyRedirectUrl(
    redirectUri: string,
    state?: string,
    errorDescription?: string
  ): string {
    const url = new URL(redirectUri);
    url.searchParams.set('error', 'access_denied');
    url.searchParams.set(
      'error_description',
      errorDescription || 'User denied the authorization request'
    );
    if (state) {
      url.searchParams.set('state', state);
    }
    return url.toString();
  },

  listAuthorizedApps(
    options?: RequestOptions
  ): Promise<OAuthAuthorizedAppList> {
    return apiClient.get<OAuthAuthorizedAppList>(`${BASE_PATH}/consents`, options);
  },

  revokeConsent(clientId: string, options?: RequestOptions): Promise<void> {
    return apiClient.delete<void>(
      `${BASE_PATH}/consents/${encodeURIComponent(clientId)}`,
      options
    );
  },
});
