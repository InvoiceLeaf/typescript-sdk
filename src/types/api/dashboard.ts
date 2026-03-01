/**
 * Dashboard Types
 * Dashboard statistics and summaries
 * Matches Dashboard.java, UploadEmail.java
 */

import type { Document } from './document';
import type { QuickSummary } from './common';

/**
 * Upload email configuration
 * Matches UploadEmail.java
 */
export interface UploadEmail {
  uploadKey?: string;
  uploadDomain?: string;
  spaceId?: string;
  spaceName?: string;
}

/**
 * Upload email list response
 * Matches UploadEmailList.java
 */
export interface UploadEmailList {
  items?: UploadEmail[];
}

/**
 * Dashboard DTO
 * Matches Dashboard.java
 */
export interface Dashboard {
  uploadEmails?: UploadEmail[];
  quickSummary?: QuickSummary;
  recentDocuments?: Document[];
  incompleteDocuments?: Document[];
  conflicts?: Document[];
}
