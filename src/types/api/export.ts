/**
 * Export Types
 * Document export functionality
 * Matches ExportDto.java, ExportCreateDto.java
 */

import { ListParams } from './common';

/**
 * Export DTO
 * Matches ExportDto.java
 */
export interface Export {
  id?: string;
  startDate?: string;
  endDate?: string;
  report?: number;
  format?: string;
  filename?: string;
  currency?: string;
  fileSize?: number;
  documentCount?: number;
  spaceId?: string;
  categoryIds?: string[];
  tagIds?: string[];
  userIds?: string[];
  documentIds?: string[];
  fileSource?: string;
  state?: number;
  message?: string;
  userId?: string;
  lastUpdate?: number;
  created?: number;
}

/**
 * Export creation DTO
 * Matches ExportCreateDto.java
 */
export interface ExportCreateDto {
  report?: number;
  format?: string;
  startDate?: string;
  endDate?: string;
  filename?: string;
  currency?: string;
  spaceId?: string;
  categoryIds?: string[];
  tagIds?: string[];
  userIds?: string[];
  documentIds?: string[];
}

/**
 * Export list parameters
 * Matches ExportListParams.java
 */
export interface ExportListParams extends ListParams {
  spaceId?: string;
  startDate?: string;
  endDate?: string;
}

/**
 * Export list response
 * Matches ExportList.java
 */
export interface ExportList {
  items?: Export[];
  params?: ListParams;
}
