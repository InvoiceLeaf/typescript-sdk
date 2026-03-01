/**
 * Channel API Service
 * Unified channel linking, token status, and link management.
 */

import type { ApiClient } from '../client';
import { RequestOptions } from '../config';
import type {
  ChannelLink,
  ChannelAuthTokenStatus,
  ChannelAuthConsumeRequest,
  ChannelLinkConsumeResponse,
} from '../types/api';

const BASE_PATH = 'channel';

export const create = (apiClient: ApiClient) => ({
  /**
   * Get all active channel links for the current user.
   */
  getUserLinks(options?: RequestOptions): Promise<ChannelLink[]> {
    return apiClient.get<ChannelLink[]>(`${BASE_PATH}/link`, options);
  },

  /**
   * Get channel auth token status (public endpoint).
   */
  getTokenStatus(
    token: string,
    options?: RequestOptions
  ): Promise<ChannelAuthTokenStatus> {
    return apiClient.get<ChannelAuthTokenStatus>(
      `${BASE_PATH}/auth/token-status`,
      {
        ...options,
        skipAuth: true,
        params: { token },
      }
    );
  },

  /**
   * Consume channel auth token and link current authenticated user.
   */
  consumeToken(
    payload: ChannelAuthConsumeRequest,
    options?: RequestOptions
  ): Promise<ChannelLinkConsumeResponse> {
    return apiClient.post<ChannelLinkConsumeResponse>(
      `${BASE_PATH}/auth/consume`,
      payload,
      options
    );
  },

  /**
   * Disconnect a channel link by ID.
   */
  disconnectLink(linkId: string, options?: RequestOptions): Promise<void> {
    return apiClient.delete<void>(`${BASE_PATH}/link/${linkId}`, options);
  },
});
