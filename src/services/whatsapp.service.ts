/**
 * WhatsApp API Service
 * Handles WhatsApp account linking, token status, and link management.
 */

import type { ApiClient } from '../client';
import { RequestOptions } from '../config';
import {
  WhatsAppLinkInitiateResponse,
  WhatsAppAuthTokenStatus,
  WhatsAppConsumeTokenRequest,
  WhatsAppLinkConsumeResponse,
  WhatsAppLinkInfo,
} from '../types/api';

const BASE_PATH = 'whatsapp';

export const create = (apiClient: ApiClient) => ({
  /**
   * Initiate WhatsApp linking — returns a 6-digit code and wa.me deep link.
   */
  initiateLink(
    spaceId?: string,
    options?: RequestOptions
  ): Promise<WhatsAppLinkInitiateResponse> {
    return apiClient.post<WhatsAppLinkInitiateResponse>(
      `${BASE_PATH}/link`,
      spaceId ? { spaceId } : undefined,
      options
    );
  },

  /**
   * Get WhatsApp auth token status (public endpoint).
   */
  getTokenStatus(
    token: string,
    options?: RequestOptions
  ): Promise<WhatsAppAuthTokenStatus> {
    return apiClient.get<WhatsAppAuthTokenStatus>(
      `${BASE_PATH}/auth/token-status`,
      {
        ...options,
        skipAuth: true,
        params: { token },
      }
    );
  },

  /**
   * Consume WhatsApp auth token and link current authenticated user.
   */
  consumeToken(
    payload: WhatsAppConsumeTokenRequest,
    options?: RequestOptions
  ): Promise<WhatsAppLinkConsumeResponse> {
    return apiClient.post<WhatsAppLinkConsumeResponse>(
      `${BASE_PATH}/auth/consume`,
      payload,
      options
    );
  },

  /**
   * Get full WhatsApp link info including delivery stats.
   */
  getLinkInfo(options?: RequestOptions): Promise<WhatsAppLinkInfo> {
    return apiClient.get<WhatsAppLinkInfo>(`${BASE_PATH}/info`, options);
  },

  /**
   * Unlink WhatsApp account.
   */
  unlink(options?: RequestOptions): Promise<void> {
    return apiClient.delete<void>(`${BASE_PATH}/link`, options);
  },
});
