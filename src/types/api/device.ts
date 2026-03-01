/**
 * Device Types
 * Mobile device management and FCM push notifications
 * Matches DeviceDto.java, DeviceCreateDto.java, DeviceUpdateDto.java
 */

import { ListParams } from './common';

/**
 * Device DTO
 * Matches DeviceDto.java
 */
export interface Device {
  id?: string;
  name?: string;
  registrationId?: string;
  userId?: string;
  deleted?: boolean;
  lastUpdate?: number;
  created?: number;
}

/**
 * Device creation DTO
 * Matches DeviceCreateDto.java
 */
export interface DeviceCreateDto {
  name?: string;
  registrationId?: string;
}

/**
 * Device update DTO
 * Matches DeviceUpdateDto.java
 */
export interface DeviceUpdateDto {
  name?: string;
  registrationId?: string;
  deleted?: boolean;
}

/**
 * Device list parameters
 * Matches DeviceListParams.java
 */
export interface DeviceListParams extends ListParams {}

/**
 * Device list response
 * Matches DeviceList.java
 */
export interface DeviceList {
  items?: Device[];
  params?: ListParams;
}
