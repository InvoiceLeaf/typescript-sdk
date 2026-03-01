/**
 * Telegram Auth API Service
 * Handles Telegram token status and token consumption for account linking.
 */

import type { ApiClient } from '../client';
import { RequestOptions } from '../config';
import {
  TelegramAuthTokenStatus,
  TelegramConsumeTokenRequest,
  TelegramLinkConsumeResponse,
} from '../types/api';

const BASE_PATH = 'telegram/auth';

export const create = (apiClient: ApiClient) => ({
  /**
   * Get Telegram auth token status (public endpoint).
   */
  getTokenStatus(
    token: string,
    options?: RequestOptions
  ): Promise<TelegramAuthTokenStatus> {
    return apiClient.get<TelegramAuthTokenStatus>(`${BASE_PATH}/token-status`, {
      ...options,
      skipAuth: true,
      params: { token },
    });
  },

  /**
   * Consume Telegram auth token and link current authenticated user.
   */
  consumeToken(
    payload: TelegramConsumeTokenRequest,
    options?: RequestOptions
  ): Promise<TelegramLinkConsumeResponse> {
    return apiClient.post<TelegramLinkConsumeResponse>(
      `${BASE_PATH}/consume`,
      payload,
      options
    );
  },
});
