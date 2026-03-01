/**
 * Profile Types
 * User profile management
 * Matches PublicProfileDto.java, PublicProfileUpdateDto.java, ProfileDto.java,
 * ProfileUpdateDto.java, ProfileAction.java, Transfer.java, ProfileStatistic.java
 */

import { ListParams } from './common';

/**
 * Public profile DTO
 * Matches PublicProfileDto.java
 */
export interface PublicProfile {
  permission?: number;
  email?: string;
  imageUrl?: string;
  firstname?: string;
  lastname?: string;
  timezone?: string;
  dateFormat?: string;
  timeFormat?: string;
  csvSeparator?: string;
  language?: string;
  referrer?: string;
  newsletter?: boolean;
  invited?: boolean;
  activated?: boolean;
  admin?: boolean;
  userId?: string;
  defaultSpaceId?: string;
  lastUpdate?: number;
  needsSetup?: boolean;
}

/**
 * Public profile update DTO
 * Matches PublicProfileUpdateDto.java
 */
export interface PublicProfileUpdateDto {
  firstname?: string;
  lastname?: string;
  email?: string;
  imageUrl?: string;
  timezone?: string;
  dateFormat?: string;
  timeFormat?: string;
  csvSeparator?: string;
  language?: string;
  newsletter?: boolean;
}

/**
 * Profile DTO
 * Matches ProfileDto.java
 */
export interface Profile {
  id?: string;
  permission?: number;
  email?: string;
  imageUrl?: string;
  firstname?: string;
  lastname?: string;
  ipAddress?: string;
  timezone?: string;
  dateFormat?: string;
  timeFormat?: string;
  csvSeparator?: string;
  language?: string;
  referrer?: string;
  newsletter?: boolean;
  invited?: boolean;
  activated?: boolean;
  userId?: string;
  defaultSpaceId?: string;
  needsSetup?: boolean;
  deleted?: boolean;
  lastUpdate?: number;
  created?: number;
}

/**
 * Profile update DTO
 * Matches ProfileUpdateDto.java
 */
export interface ProfileUpdateDto {
  email?: string;
  imageUrl?: string;
  firstname?: string;
  lastname?: string;
  ipAddress?: string;
  timezone?: string;
  dateFormat?: string;
  timeFormat?: string;
  csvSeparator?: string;
  language?: string;
  newsletter?: boolean;
  invited?: boolean;
  activated?: boolean;
}

/**
 * Profile action request
 * Matches ProfileAction.java
 */
export interface ProfileAction {
  mode?: number;
  email?: string;
  url?: string;
}

/**
 * Account transfer request
 * Matches Transfer.java
 */
export interface Transfer {
  sourceUserId?: string;
  destinationUserId?: string;
}

/**
 * Profile list parameters
 * Matches ProfileListParams.java
 */
export interface ProfileListParams extends ListParams {}

/**
 * Profile list response
 * Matches ProfileList.java
 */
export interface ProfileList {
  items?: Profile[];
  params?: ListParams;
}

/**
 * Profile date data item
 * Matches ProfileDateDataItem.java
 */
export interface ProfileDateDataItem {
  date?: string;
  value?: number;
}

/**
 * Profile cancellation reason
 * Matches ProfileCancellationReason.java
 */
export interface ProfileCancellationReason {
  type?: number;
  total?: number;
}

/**
 * Login item
 * Matches LoginItem.java
 */
export interface LoginItem {
  date?: string;
  activity?: string;
  platform?: string;
  num?: number;
}

/**
 * Profile total statistics
 * Matches ProfileTotalStatistic.java
 */
export interface ProfileTotalStatistic {
  num?: number;
  cleaned?: number;
  valid?: number;
  subscribers?: number;
  pending?: number;
  expired?: number;
  invalid?: number;
}

/**
 * Profile range statistics
 * Matches ProfileRangeStatistic.java
 */
export interface ProfileRangeStatistic {
  activeCustomers?: number;
  cancelledCustomers?: number;
}

/**
 * Profile statistics
 * Matches ProfileStatistic.java
 */
export interface ProfileStatistic {
  totals?: ProfileTotalStatistic;
  range?: ProfileRangeStatistic;
  creations?: ProfileDateDataItem[];
  testimonials?: ProfileDateDataItem[];
  expiring?: ProfileDateDataItem[];
  subscriptions?: ProfileDateDataItem[];
  cancellations?: ProfileDateDataItem[];
  cancellationReason?: ProfileCancellationReason[];
  cancellationFeedback?: string[];
  subscriptionsByCreation?: ProfileDateDataItem[];
  logs?: LoginItem[];
}
