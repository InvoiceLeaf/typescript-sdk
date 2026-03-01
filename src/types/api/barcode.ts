/**
 * Barcode Types
 * Barcode generation and supported formats
 * Matches Barcode.java, BarcodeList.java
 */

/**
 * Barcode DTO
 * Matches Barcode.java
 */
export interface Barcode {
  code?: number;
  type?: string;
}

/**
 * Barcode list response
 * Matches BarcodeList.java
 */
export interface BarcodeList {
  items?: Barcode[];
}
