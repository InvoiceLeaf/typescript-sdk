/**
 * Category Types
 * Document categorization
 * Matches CategoryDto.java, CategoryCreateDto.java, CategoryUpdateDto.java
 */

import { ListParams } from './common';
import type { Space } from './space';

/**
 * Category DTO
 * Matches CategoryDto.java
 */
export interface Category {
  id?: string;
  userId?: string;
  lastUpdate?: number;
  created?: number;
  deleted?: boolean;
  name?: string;
  color?: number;
  outgoing?: boolean;
  space?: Space;
  documents?: number;
}

/**
 * Category creation DTO
 * Matches CategoryCreateDto.java
 */
export interface CategoryCreateDto {
  name?: string;
  color?: number;
  outgoing?: boolean;
  spaceId?: string;
}

/**
 * Category update DTO
 * Matches CategoryUpdateDto.java
 */
export interface CategoryUpdateDto {
  name?: string;
  color?: number;
  outgoing?: boolean;
  deleted?: boolean;
}

/**
 * Category list parameters
 * Matches CategoryListParams.java
 */
export interface CategoryListParams extends ListParams {
  spaceId?: string;
}

/**
 * Category list response
 * Matches CategoryList.java
 */
export interface CategoryList {
  items?: Category[];
  params?: ListParams;
}
