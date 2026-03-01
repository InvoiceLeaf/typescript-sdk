/**
 * Setup API Service
 * Operations for initial workspace setup for new users
 */

import type { ApiClient } from '../client';
import type { SetupResult, SetupStatus, SetupTemplate } from '../types/api';

const BASE_PATH = '/setup';

/**
 * Setup API endpoints
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * Check if the current user needs to complete initial setup
   * Setup is required when the user has no organizations or is not a member of any space
   * @returns Setup status with needsSetup flag
   */
  getStatus: async (): Promise<SetupStatus> => {
    return apiClient.get<SetupStatus>(`${BASE_PATH}/status`);
  },

  /**
   * Perform initial workspace setup for a new user
   * Creates an organization, space, categories, tags, and invites members
   * Can only be called if the user needs setup (no organizations or space memberships)
   * @param template - Setup template containing organization and space data
   * @returns The created organization, space, and updated profile
   */
  setup: async (template: SetupTemplate): Promise<SetupResult> => {
    return apiClient.post<SetupResult>(BASE_PATH, template);
  },

  /**
   * Update the user's default space
   * The user must be a member of the target space
   * @param spaceId - ID of the space to set as default
   */
  setDefaultSpace: async (spaceId: string): Promise<void> => {
    return apiClient.put<void>(`${BASE_PATH}/default-space/${spaceId}`, {});
  },
});
