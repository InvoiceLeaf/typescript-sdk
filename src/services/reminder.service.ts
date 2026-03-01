/**
 * Reminder API Service
 * Handles reminder-related API operations
 */

import type { ApiClient } from '../client';
import { RequestOptions } from '../config';
import {
  Reminder,
  ReminderCreateDto,
  ReminderList,
  ReminderListParams,
  ReminderUpdateDto,
} from '../types/api';

/**
 * Build space-scoped path for reminders
 */
function spacePath(spaceId: string, ...segments: string[]): string {
  const base = `spaces/${encodeURIComponent(spaceId)}/reminders`;
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

/**
 * Reminder API service
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * List reminders in a space.
   * Backend enforces user ownership and only returns reminders for the current user.
   */
  list(
    spaceId: string,
    params?: ReminderListParams,
    options?: RequestOptions
  ): Promise<ReminderList> {
    return apiClient.get<ReminderList>(spacePath(spaceId), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  /**
   * Create a reminder.
   */
  create(
    spaceId: string,
    data: ReminderCreateDto,
    idempotencyKey?: string,
    options?: RequestOptions
  ): Promise<Reminder> {
    return apiClient.post<Reminder>(spacePath(spaceId), data, {
      ...options,
      headers: {
        ...options?.headers,
        ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {}),
      },
    });
  },

  /**
   * Get a reminder by ID.
   */
  getById(
    spaceId: string,
    reminderId: string,
    options?: RequestOptions
  ): Promise<Reminder> {
    return apiClient.get<Reminder>(spacePath(spaceId, reminderId), options);
  },

  /**
   * Update a reminder by ID.
   */
  update(
    spaceId: string,
    reminderId: string,
    data: ReminderUpdateDto,
    expectedVersion?: number,
    options?: RequestOptions
  ): Promise<Reminder> {
    return apiClient.patch<Reminder>(spacePath(spaceId, reminderId), data, {
      ...options,
      headers: {
        ...options?.headers,
        ...(expectedVersion !== undefined && expectedVersion !== null
          ? { 'If-Match': String(expectedVersion) }
          : {}),
      },
    });
  },

  /**
   * Cancel (delete) a reminder by ID.
   */
  delete(
    spaceId: string,
    reminderId: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(spacePath(spaceId, reminderId), options);
  },
});
