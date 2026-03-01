/**
 * Payment Method Types
 * Payment methods for tracking document payments
 * Matches PaymentMethodDto.java, PaymentMethodCreateDto.java, PaymentMethodUpdateDto.java
 */

import { ListParams } from './common';

/**
 * Payment Method DTO
 * Matches PaymentMethodDto.java
 */
export interface PaymentMethod {
  id?: string;
  userId?: string;
  lastUpdate?: number;
  created?: number;
  deleted?: boolean;
  spaceId?: string;
  name?: string;
  kind?: number;
  archived?: boolean;
}

/**
 * Payment method creation DTO
 * Matches PaymentMethodCreateDto.java
 */
export interface PaymentMethodCreateDto {
  spaceId?: string;
  name?: string;
  kind?: number;
  archived?: boolean;
}

/**
 * Payment method update DTO
 * Matches PaymentMethodUpdateDto.java
 */
export interface PaymentMethodUpdateDto {
  spaceId?: string;
  name?: string;
  kind?: number;
  archived?: boolean;
  deleted?: boolean;
}

/**
 * Payment method list parameters
 * Matches PaymentMethodListParams.java
 */
export interface PaymentMethodListParams extends ListParams {
  spaceId?: string;
}

/**
 * Payment method list response
 * Matches PaymentMethodList.java
 */
export interface PaymentMethodList {
  items?: PaymentMethod[];
  params?: ListParams;
}
