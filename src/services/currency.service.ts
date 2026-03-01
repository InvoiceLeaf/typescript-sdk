/**
 * Currency API Service
 * Handles currency lookup operations
 */

import type { ApiClient } from '../client';
import { RequestOptions } from '../config';
import { Currency, CurrencyList } from '../types/api';

const BASE_PATH = 'currencies';

/**
 * Currency API service
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * List all available currencies
   */
  list(options?: RequestOptions): Promise<CurrencyList> {
    return apiClient.get<CurrencyList>(BASE_PATH, options);
  },

  /**
   * Get a currency by code
   */
  getByCode(code: string, options?: RequestOptions): Promise<Currency> {
    return apiClient.get<Currency>(
      `${BASE_PATH}/${encodeURIComponent(code)}`,
      options
    );
  },

  /**
   * List currencies used by the current user
   * Returns currencies the user has used in their documents
   */
  listProfileCurrencies(options?: RequestOptions): Promise<CurrencyList> {
    return apiClient.get<CurrencyList>(`${BASE_PATH}/me`, options);
  },
});
