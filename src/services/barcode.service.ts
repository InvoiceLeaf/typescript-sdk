/**
 * Barcode API Service
 * Operations for barcode generation and format retrieval
 */

import type { ApiClient } from '../client';
import type { DocumentBarcode } from '../types/api';

const BASE_PATH = '/barcodes';

/**
 * Barcode API endpoints
 */
export const create = (apiClient: ApiClient) => ({
  /**
   * Get supported barcode formats
   * @returns List of supported barcode types
   */
  getBarcodes: async (): Promise<DocumentBarcode[]> => {
    return apiClient.get<DocumentBarcode[]>(`${BASE_PATH}/`);
  },

  /**
   * Generate a barcode image
   * @param code - Barcode format code (e.g., 1 for QR code, 2 for EAN-13)
   * @param rawCode - Raw value to encode in the barcode
   * @returns Barcode image as Blob (PNG format)
   */
  getImage: async (code: number, rawCode: string): Promise<Blob> => {
    const params = new URLSearchParams({
      code: code.toString(),
      rawCode,
    });
    return apiClient.getBlob(`${BASE_PATH}/image?${params.toString()}`);
  },

  /**
   * Generate a barcode image URL
   * Helper method to get the URL for embedding in img tags
   * @param code - Barcode format code
   * @param rawCode - Raw value to encode
   * @returns URL string for the barcode image
   */
  getImageUrl: (code: number, rawCode: string): string => {
    const params = new URLSearchParams({
      code: code.toString(),
      rawCode,
    });
    return `${apiClient.getBaseUrl()}${BASE_PATH}/image?${params.toString()}`;
  },
});
