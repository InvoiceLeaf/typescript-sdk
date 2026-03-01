/**
 * Conversation Types
 * AI chat conversations and message management
 * Matches ConversationDto.java, ConversationCreateDto.java, ConversationUpdateDto.java,
 * ConversationMessageDto.java, ToolCallDto.java, ToolFunctionDto.java
 */

import { ListParams } from './common';
import type { UIPlan, UIPlanContentDto } from './ui-plan';

/**
 * Tool function DTO
 * Matches ToolFunctionDto.java
 */
export interface ToolFunctionDto {
  name?: string;
  arguments?: string;
}

/**
 * Tool call DTO
 * Matches ToolCallDto.java
 */
export interface ToolCallDto {
  id?: string;
  type?: string;
  function?: ToolFunctionDto;
}

/**
 * Conversation message DTO
 * Matches ConversationMessageDto.java
 */
export interface ConversationMessage {
  id?: string;
  conversationId?: string;
  sequenceNumber?: number;
  role?: string;
  content?: string;
  toolCalls?: ToolCallDto[];
  toolCallId?: string;
  toolName?: string;
  tokenCount?: number;
  status?: string;
  created?: number;
  lastUpdate?: number;
}

/**
 * Conversation DTO
 * Matches ConversationDto.java
 */
export interface Conversation {
  id?: string;
  userId?: string;
  spaceId?: string;
  title?: string;
  description?: string;
  model?: string;
  status?: string;
  channelType?: string;
  totalTokens?: number;
  messageCount?: number;
  lastUpdate?: number;
  created?: number;
  messages?: ConversationMessage[];
  latestPlan?: UIPlan;
}

/**
 * Conversation creation DTO
 * Matches ConversationCreateDto.java
 */
export interface ConversationCreateDto {
  spaceId?: string;
  title?: string;
  systemPrompt?: string;
  model?: string;
  initialMessage?: string;
}

/**
 * Conversation update DTO
 * Matches ConversationUpdateDto.java
 */
export interface ConversationUpdateDto {
  title?: string;
  description?: string;
  status?: string;
}

/**
 * Conversation list parameters
 * Matches ConversationListParams.java
 */
export interface ConversationListParams extends ListParams {
  spaceId?: string;
  status?: string;
  channelType?: string;
}

/**
 * Conversation list response
 * Matches ConversationList.java
 */
export interface ConversationList {
  items?: Conversation[];
  params?: ListParams;
}

/**
 * Message send DTO
 * Matches MessageSendDto.java
 */
export interface MessageSend {
  content?: string;
  stream?: boolean;
  /** If true, enables data-aware chat with function calling to query user's invoice data */
  useTools?: boolean;
  /** Current page path the user is viewing (e.g., "/documents/abc123") for context awareness */
  currentPath?: string;
}

/**
 * Chat response DTO
 * Matches ChatResponse.java
 *
 * The response separates:
 * - content: Clean text summary/answer displayed in the chat pane
 * - uiSchema: Optional UI schema for visualizations (table, chart) displayed in a separate pane
 * - uiPlan: Saved dashboard plans (for UI plan generation mode)
 */
export interface ChatResponse {
  messageId?: string;
  content?: string;
  toolCalls?: ToolCallDto[];
  attachments?: ChatAttachmentDto[];
  uiPlan?: UIPlanContentDto;
  uiSchema?: UIPlanContentDto; // Optional visualization schema for data queries
  promptTokens?: number;
  completionTokens?: number;
  totalTokens?: number;
  tokensUsed?: number;
  finishReason?: string;
}

export interface ChatAttachmentDto {
  type?: string;
  documentId?: string;
  fileName?: string;
  contentType?: string;
  downloadPath?: string;
}

// Type aliases for service compatibility
export type ConversationCreate = ConversationCreateDto;
export type ConversationUpdate = ConversationUpdateDto;
