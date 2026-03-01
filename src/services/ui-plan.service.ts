/**
 * UI Plan API Service
 * Operations for AI-generated UI plans and dashboard layouts
 */

import type { ApiClient } from '../client';
import type {
  UIPlan,
  UIPlanCreateDto,
  UIPlanUpdateDto,
  UIPlanList,
  UIPlanListParams,
  FixedMenuUIPlanDto,
} from '../types/api';

const getBasePath = (spaceId: string) => `/spaces/${spaceId}/ui-plans`;

/**
 * UI Plan API endpoints
 */
export const create = (apiClient: ApiClient) => ({
  // ==================== UI Plan CRUD ====================

  /**
   * List UI plans in a space
   * @param spaceId - Space ID
   * @param params - Pagination, sorting, and filter options
   * @returns Paginated list of UI plans
   */
  list: async (
    spaceId: string,
    params?: UIPlanListParams
  ): Promise<UIPlanList> => {
    const queryParams = new URLSearchParams();
    if (params?.conversationId)
      queryParams.set('conversationId', params.conversationId);
    if (params?.status) queryParams.set('status', params.status);
    if (params?.search) queryParams.set('search', params.search);
    if (params?.fixedMenuOnly !== undefined) {
      queryParams.set('fixedMenuOnly', params.fixedMenuOnly.toString());
    }
    if (params?.sort) queryParams.set('sort', params.sort);
    if (params?.order) queryParams.set('order', params.order);
    if (params?.page !== undefined)
      queryParams.set('page', params.page.toString());
    if (params?.limit !== undefined)
      queryParams.set('limit', params.limit.toString());

    const query = queryParams.toString();
    return apiClient.get<UIPlanList>(
      `${getBasePath(spaceId)}${query ? `?${query}` : ''}`
    );
  },

  /**
   * Create a new UI plan
   * UI plans are typically created automatically by AI chat
   * @param spaceId - Space ID
   * @param data - UI plan creation data
   * @returns The created UI plan
   */
  create: async (spaceId: string, data: UIPlanCreateDto): Promise<UIPlan> => {
    return apiClient.post<UIPlan>(getBasePath(spaceId), data);
  },

  /**
   * Get a UI plan by ID
   * @param spaceId - Space ID
   * @param id - UI plan ID
   * @returns The UI plan
   */
  get: async (spaceId: string, id: string): Promise<UIPlan> => {
    return apiClient.get<UIPlan>(`${getBasePath(spaceId)}/${id}`);
  },

  /**
   * Update a UI plan
   * @param spaceId - Space ID
   * @param id - UI plan ID
   * @param data - Update data
   * @returns The updated UI plan
   */
  update: async (
    spaceId: string,
    id: string,
    data: UIPlanUpdateDto
  ): Promise<UIPlan> => {
    return apiClient.put<UIPlan>(`${getBasePath(spaceId)}/${id}`, data);
  },

  /**
   * Delete a UI plan
   * @param spaceId - Space ID
   * @param id - UI plan ID
   */
  delete: async (spaceId: string, id: string): Promise<void> => {
    return apiClient.delete(`${getBasePath(spaceId)}/${id}`);
  },

  /**
   * Search UI plans with advanced filters
   * @param spaceId - Space ID
   * @param params - Search and pagination parameters
   * @returns Search results
   */
  search: async (
    spaceId: string,
    params: UIPlanListParams
  ): Promise<UIPlanList> => {
    return apiClient.post<UIPlanList>(`${getBasePath(spaceId)}/search`, params);
  },

  // ==================== Fixed Menu Operations ====================

  /**
   * Get fixed menu items for a space
   * Returns UI plans configured as fixed menu items, ordered by menu position
   * @param spaceId - Space ID
   * @returns List of fixed menu UI plans
   */
  getFixedMenuItems: async (spaceId: string): Promise<FixedMenuUIPlanDto[]> => {
    return apiClient.get<FixedMenuUIPlanDto[]>(`${getBasePath(spaceId)}/menu`);
  },

  /**
   * Add a UI plan to the fixed menu
   * Requires MANAGER permission
   * @param spaceId - Space ID
   * @param id - UI plan ID
   * @param menuOrder - Menu position (0-based)
   * @param menuIcon - Menu icon name
   * @returns The updated UI plan
   */
  setAsFixedMenu: async (
    spaceId: string,
    id: string,
    menuOrder?: number,
    menuIcon?: string
  ): Promise<UIPlan> => {
    const queryParams = new URLSearchParams();
    if (menuOrder !== undefined)
      queryParams.set('menuOrder', menuOrder.toString());
    if (menuIcon) queryParams.set('menuIcon', menuIcon);

    const query = queryParams.toString();
    return apiClient.put<UIPlan>(
      `${getBasePath(spaceId)}/${id}/menu${query ? `?${query}` : ''}`,
      {}
    );
  },

  /**
   * Remove a UI plan from the fixed menu
   * Requires MANAGER permission
   * @param spaceId - Space ID
   * @param id - UI plan ID
   * @returns The updated UI plan
   */
  removeFromFixedMenu: async (spaceId: string, id: string): Promise<UIPlan> => {
    return apiClient.delete(`${getBasePath(spaceId)}/${id}/menu`);
  },
});
