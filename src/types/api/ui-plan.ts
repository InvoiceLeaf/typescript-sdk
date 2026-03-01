/**
 * UI Plan Types
 * AI-generated UI plans and dashboard layouts
 * Matches UIPlanDto.java, UIPlanCreateDto.java, UIPlanUpdateDto.java,
 * UIPlanContentDto.java, WidgetInstanceDto.java, LayoutDto.java,
 * WidgetDefinitionDto.java, FixedMenuUIPlanDto.java
 */

import { ListParams } from './common';

/**
 * Layout position for a widget in a grid
 * Matches LayoutDto.java
 */
export interface LayoutDto {
  x?: number;
  y?: number;
  w?: number;
  h?: number;
}

/**
 * Widget instance within a UI plan
 * Matches WidgetInstanceDto.java
 */
export interface WidgetInstanceDto {
  widgetId?: string;
  title?: string;
  description?: string;
  dataBindings?: Record<string, string>;
  props?: Record<string, unknown>;
  layout?: LayoutDto;
}

/**
 * UI plan content structure with widgets
 * Matches UIPlanContentDto.java
 */
export interface UIPlanContentDto {
  version?: string;
  title?: string;
  description?: string;
  intentSummary?: string;
  widgets?: WidgetInstanceDto[];
}

/**
 * UI Plan DTO
 * Matches UIPlanDto.java
 */
export interface UIPlan {
  id?: string;
  userId?: string;
  spaceId?: string;
  conversationId?: string;
  messageId?: string;
  title?: string;
  description?: string;
  intentSummary?: string;
  schemaVersion?: string;
  plan?: UIPlanContentDto;
  isFixedMenu?: boolean;
  menuOrder?: number;
  menuIcon?: string;
  status?: string;
  lastUpdate?: number;
  created?: number;
}

/**
 * UI Plan creation DTO
 * Matches UIPlanCreateDto.java
 */
export interface UIPlanCreateDto {
  spaceId?: string;
  conversationId?: string;
  title?: string;
  planJson?: string;
}

/**
 * UI Plan update DTO
 * Matches UIPlanUpdateDto.java
 */
export interface UIPlanUpdateDto {
  title?: string;
  description?: string;
  planJson?: string;
  isFixedMenu?: boolean;
  menuOrder?: number;
  menuIcon?: string;
  status?: string;
}

/**
 * Widget definition in the catalog
 * Matches WidgetDefinitionDto.java
 */
export interface WidgetDefinitionDto {
  id?: string;
  type?: string;
  name?: string;
  displayName?: string;
  description?: string;
  typeTags?: string[];
  configSchema?: Record<string, string>;
  dataRequirements?: string[];
  supportedSizes?: string[];
}

/**
 * Simplified DTO for fixed menu listing
 * Matches FixedMenuUIPlanDto.java
 */
export interface FixedMenuUIPlanDto {
  id?: string;
  title?: string;
  intentSummary?: string;
  menuOrder?: number;
  menuIcon?: string;
}

/**
 * UI Plan list parameters
 * Matches UIPlanListParams.java
 */
export interface UIPlanListParams extends ListParams {
  spaceId?: string;
  conversationId?: string;
  fixedMenuOnly?: boolean;
  status?: string;
}

/**
 * UI Plan list response
 * Matches UIPlanList.java
 */
export interface UIPlanList {
  items?: UIPlan[];
  params?: ListParams;
}
