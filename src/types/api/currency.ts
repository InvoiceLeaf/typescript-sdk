/**
 * Currency Types
 * ISO 4217 currency representation
 * Matches CurrencyDto.java, CurrencyList.java
 */

/**
 * Currency DTO
 * Matches CurrencyDto.java
 */
export interface Currency {
  code?: string;
  name?: string;
  symbol?: string;
  minorUnits?: number;
}

/**
 * Currency list response
 * Matches CurrencyList.java
 */
export interface CurrencyList {
  items?: Currency[];
}
