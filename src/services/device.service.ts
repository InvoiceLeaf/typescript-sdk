/**
 * Device API Service
 * Operations for mobile device management and FCM synchronization
 */

import type { ApiClient } from '../client';
import type {
  Device,
  DeviceCreateDto,
  DeviceList,
  ListParams,
} from '../types/api';

const BASE_PATH = '/devices';

/**
 * Device API endpoints
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * List all registered devices for the current user
   * @param params - Pagination and sorting options
   * @returns Paginated list of devices
   */
  list: async (params?: ListParams): Promise<DeviceList> => {
    const queryParams = new URLSearchParams();
    if (params?.sort) queryParams.set('sort', params.sort);
    if (params?.order) queryParams.set('order', params.order);
    if (params?.page !== undefined)
      queryParams.set('page', params.page.toString());
    if (params?.limit !== undefined)
      queryParams.set('limit', params.limit.toString());

    const query = queryParams.toString();
    return apiClient.get<DeviceList>(`${BASE_PATH}${query ? `?${query}` : ''}`);
  },

  /**
   * Register a new device for push notifications
   * @param data - Device registration data including FCM token
   * @returns The registered device
   */
  register: async (data: DeviceCreateDto): Promise<Device> => {
    return apiClient.post<Device>(BASE_PATH, data);
  },

  /**
   * Unregister a device from push notifications
   * @param id - Device ID to unregister
   */
  unregister: async (id: string): Promise<void> => {
    return apiClient.delete(`${BASE_PATH}/${id}`);
  },

  /**
   * Trigger an immediate sync for a specific device
   * @param id - Device ID to trigger sync for
   */
  syncNow: async (id: string): Promise<void> => {
    return apiClient.post<void>(`${BASE_PATH}/syncNow/${id}`, {});
  },

  /**
   * Send sync message to all other devices
   * Notifies all user's devices except the originating one
   * @param regId - FCM registration ID of the originating device (will be excluded)
   * @param lastSync - Timestamp of the last sync operation (Unix milliseconds)
   */
  sendSyncMessage: async (regId: string, lastSync: number): Promise<void> => {
    return apiClient.post<void>(
      `${BASE_PATH}/sendSyncMessageToOtherDevices/${regId}/${lastSync}`,
      {}
    );
  },
});
