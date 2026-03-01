/**
 * Barcode API Service
 */

import type { ApiClient } from '../client';
import type { DocumentBarcode } from '../types/api';

const BASE_PATH = '/barcodes';

export const create = (apiClient: ApiClient) => ({
  getBarcodes: async (): Promise<DocumentBarcode[]> => {
    return apiClient.get<DocumentBarcode[]>(BASE_PATH);
  },

  getImage: async (code: number, rawCode: string): Promise<Blob> => {
    return apiClient.getBlob(`${BASE_PATH}/image`, {
      params: { code, rawCode },
    });
  },

  getImageUrl: (code: number, rawCode: string): string => {
    const params = new URLSearchParams({
      code: code.toString(),
      rawCode,
    });
    return `${apiClient.getBaseUrl()}${BASE_PATH}/image?${params.toString()}`;
  },
});
