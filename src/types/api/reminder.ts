/**
 * Reminder Types
 * User-owned reminder scheduling and delivery
 * Matches ReminderDto.java, ReminderCreateDto.java, ReminderUpdateDto.java
 */

/**
 * Reminder schedule type values.
 */
export type ReminderScheduleType = 'one_time' | 'rrule';

/**
 * Reminder status values.
 */
export type ReminderStatus = 'active' | 'paused' | 'completed' | 'cancelled';

/**
 * Reminder AI rendering mode values.
 */
export type ReminderAiMode = 'off' | 'light_rewrite' | 'tool_enabled';

/**
 * Reminder DTO
 * Matches ReminderDto.java
 */
export interface Reminder {
  id?: string;
  spaceId?: string;
  userId?: string;
  title?: string;
  promptText?: string;
  deliveryTextTemplate?: string;
  scheduleType?: ReminderScheduleType;
  dtStart?: number;
  timeZone?: string;
  rrule?: string;
  nextFireAt?: number;
  status?: ReminderStatus;
  aiMode?: ReminderAiMode;
  lastFiredAt?: number;
  version?: number;
  lastUpdate?: number;
  created?: number;
  deleted?: boolean;
}

/**
 * Reminder creation DTO
 * Matches ReminderCreateDto.java
 */
export interface ReminderCreateDto {
  title?: string;
  promptText?: string;
  deliveryTextTemplate?: string;
  scheduleType?: ReminderScheduleType;
  dtStart?: number;
  timeZone?: string;
  rrule?: string;
  aiMode?: ReminderAiMode;
}

/**
 * Reminder update DTO
 * Matches ReminderUpdateDto.java
 */
export interface ReminderUpdateDto {
  version?: number;
  title?: string;
  promptText?: string;
  deliveryTextTemplate?: string;
  scheduleType?: ReminderScheduleType;
  dtStart?: number;
  timeZone?: string;
  rrule?: string;
  aiMode?: ReminderAiMode;
  status?: ReminderStatus;
}

/**
 * Reminder list parameters
 * Matches ReminderListParams.java
 */
export interface ReminderListParams {
  spaceId?: string;
  status?: ReminderStatus;
  from?: number;
  to?: number;
  limit?: number;
  offset?: number;
  count?: number;
}

/**
 * Reminder list response
 * Matches ReminderList.java
 */
export interface ReminderList {
  items?: Reminder[];
  params?: ReminderListParams;
}
