/**
 * Conversation API Service
 * Operations for AI chat conversations and message management
 */

import type { ApiClient } from '../client';
import type {
  Conversation,
  ConversationCreate,
  ConversationUpdate,
  ConversationList,
  ConversationListParams,
  ConversationMessage,
  MessageSend,
  ChatResponse,
} from '../types/api';

const getBasePath = (spaceId: string) => `/spaces/${spaceId}/conversations`;

/**
 * Conversation API endpoints
 */
export const create = (apiClient: ApiClient) => ({
  // ==================== Conversation CRUD ====================

  /**
   * List conversations in a space
   * @param spaceId - Space ID
   * @param params - Pagination, sorting, and filter options
   * @returns Paginated list of conversations
   */
  list: async (
    spaceId: string,
    params?: ConversationListParams
  ): Promise<ConversationList> => {
    const queryParams = new URLSearchParams();
    if (params?.search) queryParams.set('search', params.search);
    if (params?.status) queryParams.set('status', params.status);
    if (params?.channelType) queryParams.set('channelType', params.channelType);
    if (params?.sort) queryParams.set('sort', params.sort);
    if (params?.order) queryParams.set('order', params.order);
    if (params?.page !== undefined)
      queryParams.set('page', params.page.toString());
    if (params?.limit !== undefined)
      queryParams.set('limit', params.limit.toString());

    const query = queryParams.toString();
    return apiClient.get<ConversationList>(
      `${getBasePath(spaceId)}${query ? `?${query}` : ''}`
    );
  },

  /**
   * Create a new conversation
   * @param spaceId - Space ID
   * @param data - Conversation creation data
   * @returns The created conversation
   */
  create: async (
    spaceId: string,
    data: ConversationCreate
  ): Promise<Conversation> => {
    return apiClient.post<Conversation>(getBasePath(spaceId), data);
  },

  /**
   * Get a conversation by ID
   * @param spaceId - Space ID
   * @param id - Conversation ID
   * @returns The conversation
   */
  get: async (spaceId: string, id: string): Promise<Conversation> => {
    return apiClient.get<Conversation>(`${getBasePath(spaceId)}/${id}`);
  },

  /**
   * Update a conversation
   * @param spaceId - Space ID
   * @param id - Conversation ID
   * @param data - Update data
   * @returns The updated conversation
   */
  update: async (
    spaceId: string,
    id: string,
    data: ConversationUpdate
  ): Promise<Conversation> => {
    return apiClient.put<Conversation>(`${getBasePath(spaceId)}/${id}`, data);
  },

  /**
   * Delete a conversation
   * @param spaceId - Space ID
   * @param id - Conversation ID
   */
  delete: async (spaceId: string, id: string): Promise<void> => {
    return apiClient.delete(`${getBasePath(spaceId)}/${id}`);
  },

  /**
   * Search conversations with advanced filters
   * @param spaceId - Space ID
   * @param params - Search and pagination parameters
   * @returns Search results
   */
  search: async (
    spaceId: string,
    params: ConversationListParams
  ): Promise<ConversationList> => {
    return apiClient.post<ConversationList>(
      `${getBasePath(spaceId)}/search`,
      params
    );
  },

  // ==================== Message Operations ====================

  /**
   * List messages in a conversation
   * @param spaceId - Space ID
   * @param conversationId - Conversation ID
   * @param options - Pagination options
   * @returns List of messages
   */
  listMessages: async (
    spaceId: string,
    conversationId: string,
    options?: { afterSequence?: number; limit?: number }
  ): Promise<ConversationMessage[]> => {
    const queryParams = new URLSearchParams();
    if (options?.afterSequence !== undefined) {
      queryParams.set('afterSequence', options.afterSequence.toString());
    }
    if (options?.limit !== undefined) {
      queryParams.set('limit', options.limit.toString());
    }

    const query = queryParams.toString();
    return apiClient.get<ConversationMessage[]>(
      `${getBasePath(spaceId)}/${conversationId}/messages${query ? `?${query}` : ''}`
    );
  },

  /**
   * Send a message and get an AI response (non-streaming)
   * @param spaceId - Space ID
   * @param conversationId - Conversation ID
   * @param data - Message content
   * @returns AI response with optional UI plan
   */
  sendMessage: async (
    spaceId: string,
    conversationId: string,
    data: MessageSend
  ): Promise<ChatResponse> => {
    return apiClient.post<ChatResponse>(
      `${getBasePath(spaceId)}/${conversationId}/messages`,
      data
    );
  },

  /**
   * Create an EventSource for streaming message responses
   * @param spaceId - Space ID
   * @param conversationId - Conversation ID
   * @param content - Message content to send
   * @param currentPath - Optional current page path for context-aware responses
   * @returns EventSource for SSE streaming
   */
  streamMessage: (
    spaceId: string,
    conversationId: string,
    content: string,
    currentPath?: string
  ): EventSource => {
    const params = new URLSearchParams({ content });
    if (currentPath) {
      params.set('currentPath', currentPath);
    }
    const url = `${apiClient.getBaseUrl()}${getBasePath(spaceId)}/${conversationId}/messages/stream?${params.toString()}`;

    // Note: For authenticated SSE, you may need to use fetch with ReadableStream
    // instead of EventSource, as EventSource doesn't support custom headers
    return new EventSource(url);
  },

  /**
   * Stream message with authentication support
   * Uses fetch API with ReadableStream for SSE with custom headers
   * @param spaceId - Space ID
   * @param conversationId - Conversation ID
   * @param content - Message content
   * @param useTools - Whether to enable tool use for data-aware chat
   * @param currentPath - Optional current page path for context-aware responses
   * @param onEvent - Callback for each SSE event (type: 'token' | 'tool_call' | 'ui_plan' | 'complete' | 'error')
   * @param signal - AbortSignal for cancellation
   */
  streamMessageWithAuth: async (
    spaceId: string,
    conversationId: string,
    content: string,
    useTools: boolean,
    currentPath: string | undefined,
    onEvent: (type: string, data: string) => void,
    signal?: AbortSignal
  ): Promise<void> => {
    const params = new URLSearchParams({ content });
    if (useTools) {
      params.set('useTools', 'true');
    }
    if (currentPath) {
      params.set('currentPath', currentPath);
    }
    const url = `${getBasePath(spaceId)}/${conversationId}/messages/stream?${params.toString()}`;

    // Use getEventStream for proper SSE handling (no timeout, correct headers)
    const response = await apiClient.getEventStream(url, { signal });
    const reader = response.body?.getReader();
    const decoder = new TextDecoder();

    if (!reader) {
      throw new Error('No response body');
    }

    let buffer = '';
    let currentEventType = 'message';

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('event:')) {
            currentEventType = line.substring(6).trim();
          } else if (line.startsWith('data:')) {
            const data = line.substring(5).trim();
            onEvent(currentEventType, data);
            // Reset to default after processing
            currentEventType = 'message';
          }
          // Empty lines are SSE event separators, ignore them
        }
      }
    } finally {
      // Ensure reader is released even if aborted
      reader.releaseLock();
    }
  },
});
