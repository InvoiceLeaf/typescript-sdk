/**
 * Company Types
 * Business entities (suppliers and receivers) following EN 16931 standards
 * Matches CompanyDto.java, CompanyCreateDto.java, CompanyUpdateDto.java
 */

import { ListParams } from './common';
import { Space } from './space';

/**
 * Company DTO - Business entity (supplier or receiver)
 * Matches CompanyDto.java
 * EN 16931 compliance: Contains fields mapped to BG-4 (SELLER) and BG-7 (BUYER) business groups.
 */
export interface Company {
  id?: string;
  space?: Space;
  userId?: string;
  deleted?: boolean;
  lastUpdate?: number;
  created?: number;
  displayName?: string;
  name?: string;
  country?: string;
  countryIso?: string;
  street?: string;
  addressLine2?: string;
  state?: string;
  zip?: string;
  city?: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  fax?: string;
  taxNumber?: string;
  vatId?: string;
  commercialRegister?: string;
  electronicAddress?: string;
  electronicAddressScheme?: string;
  iban?: string;
  bic?: string;
  url?: string;
  icon?: string;
  supplier?: number;
  receiver?: number;
  /**
   * Marks this company as one of the Space's own billing addresses.
   * Used to determine invoice direction (accountingType).
   */
  billingAddress?: boolean;
}

/**
 * Company creation DTO
 * Matches CompanyCreateDto.java
 */
export interface CompanyCreateDto {
  spaceId?: string;
  displayName?: string;
  name?: string;
  country?: string;
  countryIso?: string;
  street?: string;
  addressLine2?: string;
  state?: string;
  zip?: string;
  city?: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  fax?: string;
  taxNumber?: string;
  vatId?: string;
  commercialRegister?: string;
  electronicAddress?: string;
  electronicAddressScheme?: string;
  iban?: string;
  bic?: string;
  url?: string;
  icon?: string;
  billingAddress?: boolean;
}

/**
 * Company update DTO
 * Matches CompanyUpdateDto.java
 */
export interface CompanyUpdateDto {
  spaceId?: string;
  deleted?: boolean;
  displayName?: string;
  name?: string;
  country?: string;
  countryIso?: string;
  street?: string;
  addressLine2?: string;
  state?: string;
  zip?: string;
  city?: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  fax?: string;
  taxNumber?: string;
  vatId?: string;
  commercialRegister?: string;
  electronicAddress?: string;
  electronicAddressScheme?: string;
  iban?: string;
  bic?: string;
  url?: string;
  icon?: string;
  billingAddress?: boolean;
}

/**
 * Company list parameters
 * Matches CompanyListParams.java
 */
export interface CompanyListParams extends ListParams {
  spaceId?: string;
  billingAddress?: boolean;
}

/**
 * Company list response
 * Matches CompanyList.java
 */
export interface CompanyList {
  items?: Company[];
  params?: ListParams;
}
