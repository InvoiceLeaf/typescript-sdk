/**
 * Tag Types
 * Document tagging for flexible categorization
 * Matches TagDto.java, TagCreateDto.java, TagUpdateDto.java
 */

import { ListParams } from './common';
import type { Space } from './space';

/**
 * Tag DTO
 * Matches TagDto.java
 */
export interface Tag {
  id?: string;
  userId?: string;
  lastUpdate?: number;
  created?: number;
  deleted?: boolean;
  name?: string;
  color?: number;
  space?: Space;
}

/**
 * Tag creation DTO
 * Matches TagCreateDto.java
 */
export interface TagCreateDto {
  name?: string;
  color?: number;
  spaceId?: string;
}

/**
 * Tag update DTO
 * Matches TagUpdateDto.java
 */
export interface TagUpdateDto {
  name?: string;
  color?: number;
  deleted?: boolean;
}

/**
 * Tag list parameters
 * Matches TagListParams.java
 */
export interface TagListParams extends ListParams {
  spaceId?: string;
}

/**
 * Tag list response
 * Matches TagList.java
 */
export interface TagList {
  items?: Tag[];
  params?: ListParams;
}
