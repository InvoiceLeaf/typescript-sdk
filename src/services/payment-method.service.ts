/**
 * Payment Method API Service
 * Handles all payment method-related API operations
 */

import type { ApiClient } from '../client';
import { RequestOptions } from '../config';
import {
  PaymentMethod,
  PaymentMethodCreateDto,
  PaymentMethodList,
  PaymentMethodListParams,
  PaymentMethodUpdateDto,
} from '../types/api';

/**
 * Build space-scoped path for payment methods
 */
function spacePath(spaceId: string, ...segments: string[]): string {
  const base = `spaces/${encodeURIComponent(spaceId)}/payment-methods`;
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

/**
 * Payment Method API service
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * List payment methods in a space
   */
  list(
    spaceId: string,
    params?: PaymentMethodListParams,
    options?: RequestOptions
  ): Promise<PaymentMethodList> {
    return apiClient.get<PaymentMethodList>(spacePath(spaceId), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  /**
   * Get a single payment method by ID
   */
  getById(
    spaceId: string,
    paymentMethodId: string,
    options?: RequestOptions
  ): Promise<PaymentMethod> {
    return apiClient.get<PaymentMethod>(
      spacePath(spaceId, paymentMethodId),
      options
    );
  },

  /**
   * Create a new payment method
   */
  create(
    spaceId: string,
    data: PaymentMethodCreateDto,
    options?: RequestOptions
  ): Promise<PaymentMethod> {
    return apiClient.post<PaymentMethod>(spacePath(spaceId), data, options);
  },

  /**
   * Update an existing payment method
   */
  update(
    spaceId: string,
    paymentMethodId: string,
    data: PaymentMethodUpdateDto,
    options?: RequestOptions
  ): Promise<PaymentMethod> {
    return apiClient.put<PaymentMethod>(
      spacePath(spaceId, paymentMethodId),
      data,
      options
    );
  },

  /**
   * Delete a payment method (soft delete)
   */
  delete(
    spaceId: string,
    paymentMethodId: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(
      spacePath(spaceId, paymentMethodId),
      options
    );
  },

  /**
   * Search payment methods with advanced filters
   */
  search(
    spaceId: string,
    params: PaymentMethodListParams,
    options?: RequestOptions
  ): Promise<PaymentMethodList> {
    return apiClient.post<PaymentMethodList>(
      spacePath(spaceId, 'search'),
      params,
      options
    );
  },
});
