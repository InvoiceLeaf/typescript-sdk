/**
 * API Error Types and Handling
 * Comprehensive error classification and user-friendly error messages
 */

/**
 * API error codes
 */
export enum ApiErrorCode {
  // Authentication errors (401)
  UNAUTHORIZED = 'UNAUTHORIZED',
  TOKEN_EXPIRED = 'TOKEN_EXPIRED',
  TOKEN_INVALID = 'TOKEN_INVALID',
  TOKEN_REVOKED = 'TOKEN_REVOKED',

  // Authorization errors (403)
  FORBIDDEN = 'FORBIDDEN',
  INSUFFICIENT_PERMISSIONS = 'INSUFFICIENT_PERMISSIONS',
  INSUFFICIENT_SCOPE = 'INSUFFICIENT_SCOPE',
  SPACE_ACCESS_DENIED = 'SPACE_ACCESS_DENIED',

  // Client errors (4xx)
  BAD_REQUEST = 'BAD_REQUEST',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  NOT_FOUND = 'NOT_FOUND',
  CONFLICT = 'CONFLICT',
  RATE_LIMITED = 'RATE_LIMITED',
  PAYLOAD_TOO_LARGE = 'PAYLOAD_TOO_LARGE',

  // Server errors (5xx)
  INTERNAL_SERVER_ERROR = 'INTERNAL_SERVER_ERROR',
  SERVICE_UNAVAILABLE = 'SERVICE_UNAVAILABLE',
  GATEWAY_TIMEOUT = 'GATEWAY_TIMEOUT',

  // Network errors
  NETWORK_ERROR = 'NETWORK_ERROR',
  TIMEOUT = 'TIMEOUT',
  OFFLINE = 'OFFLINE',
  ABORTED = 'ABORTED',

  // Unknown
  UNKNOWN = 'UNKNOWN',
}

/**
 * Backend error response structure
 */
export interface ApiErrorResponse {
  error: string;
  message: string;
  timestamp?: number;
  path?: string;
  details?: Record<string, string[]>;
}

/**
 * API Error class with rich context
 */
export class ApiError extends Error {
  readonly code: ApiErrorCode;
  readonly status: number;
  readonly response?: ApiErrorResponse;
  readonly retryable: boolean;
  readonly requestId?: string;
  readonly timestamp: Date;
  readonly originalError?: unknown;

  constructor(params: {
    code: ApiErrorCode;
    message: string;
    status: number;
    response?: ApiErrorResponse;
    retryable?: boolean;
    requestId?: string;
    originalError?: unknown;
  }) {
    super(params.message);
    this.name = 'ApiError';
    this.code = params.code;
    this.status = params.status;
    this.response = params.response;
    this.retryable = params.retryable ?? false;
    this.requestId = params.requestId;
    this.timestamp = new Date();
    this.originalError = params.originalError;

    // Maintain proper stack trace
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ApiError);
    }
  }

  /**
   * Check if error requires re-authentication
   */
  isAuthError(): boolean {
    return [
      ApiErrorCode.UNAUTHORIZED,
      ApiErrorCode.TOKEN_EXPIRED,
      ApiErrorCode.TOKEN_INVALID,
      ApiErrorCode.TOKEN_REVOKED,
    ].includes(this.code);
  }

  /**
   * Check if error is a permission issue
   */
  isPermissionError(): boolean {
    return [
      ApiErrorCode.FORBIDDEN,
      ApiErrorCode.INSUFFICIENT_PERMISSIONS,
      ApiErrorCode.INSUFFICIENT_SCOPE,
      ApiErrorCode.SPACE_ACCESS_DENIED,
    ].includes(this.code);
  }

  /**
   * Check if error is network-related
   */
  isNetworkError(): boolean {
    return [
      ApiErrorCode.NETWORK_ERROR,
      ApiErrorCode.TIMEOUT,
      ApiErrorCode.OFFLINE,
    ].includes(this.code);
  }

  /**
   * Check if request can be retried
   */
  canRetry(): boolean {
    return this.retryable;
  }

  /**
   * Get user-friendly error message
   */
  getUserMessage(): string {
    switch (this.code) {
      case ApiErrorCode.UNAUTHORIZED:
      case ApiErrorCode.TOKEN_EXPIRED:
      case ApiErrorCode.TOKEN_INVALID:
      case ApiErrorCode.TOKEN_REVOKED:
        return 'Your session has expired. Please sign in again.';

      case ApiErrorCode.FORBIDDEN:
      case ApiErrorCode.INSUFFICIENT_PERMISSIONS:
      case ApiErrorCode.SPACE_ACCESS_DENIED:
        return 'You do not have permission to perform this action.';

      case ApiErrorCode.INSUFFICIENT_SCOPE:
        return 'Your API key does not have access to this operation.';

      case ApiErrorCode.NOT_FOUND:
        return 'The requested resource was not found.';

      case ApiErrorCode.RATE_LIMITED:
        return 'Too many requests. Please wait a moment and try again.';

      case ApiErrorCode.VALIDATION_ERROR:
        return (
          this.response?.message || 'Please check your input and try again.'
        );

      case ApiErrorCode.PAYLOAD_TOO_LARGE:
        return 'The file is too large. Please try a smaller file.';

      case ApiErrorCode.NETWORK_ERROR:
      case ApiErrorCode.OFFLINE:
        return 'Unable to connect. Please check your internet connection.';

      case ApiErrorCode.TIMEOUT:
        return 'The request timed out. Please try again.';

      case ApiErrorCode.SERVICE_UNAVAILABLE:
        return 'The service is temporarily unavailable. Please try again later.';

      case ApiErrorCode.ABORTED:
        return 'The request was cancelled.';

      default:
        return (
          this.response?.message ||
          'An unexpected error occurred. Please try again.'
        );
    }
  }

  /**
   * Get validation errors by field
   */
  getValidationErrors(): Record<string, string[]> {
    return this.response?.details || {};
  }
}

/**
 * Type guard for ApiError
 */
export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

/**
 * Create ApiError from HTTP response
 */
export async function createApiErrorFromResponse(
  response: Response,
  requestId?: string
): Promise<ApiError> {
  let errorResponse: ApiErrorResponse | undefined;

  try {
    const contentType = response.headers.get('content-type');
    if (contentType?.includes('application/json')) {
      errorResponse = await response.json();
    }
  } catch {
    // Ignore JSON parse errors
  }

  const code = mapStatusToErrorCode(
    response.status,
    errorResponse,
    response.headers
  );
  const message = errorResponse?.message || getDefaultMessage(response.status);

  return new ApiError({
    code,
    message,
    status: response.status,
    response: errorResponse,
    retryable: response.status >= 500 || response.status === 429,
    requestId,
  });
}

/**
 * Create ApiError from network/fetch error
 */
export function createApiErrorFromException(
  error: unknown,
  requestId?: string
): ApiError {
  // AbortError (request cancelled)
  if (error instanceof Error && error.name === 'AbortError') {
    return new ApiError({
      code: ApiErrorCode.ABORTED,
      message: 'Request was cancelled',
      status: 0,
      retryable: false,
      requestId,
      originalError: error,
    });
  }

  // Timeout error
  if (error instanceof Error && error.name === 'TimeoutError') {
    return new ApiError({
      code: ApiErrorCode.TIMEOUT,
      message: 'Request timed out',
      status: 0,
      retryable: true,
      requestId,
      originalError: error,
    });
  }

  // Network error
  if (error instanceof TypeError && error.message.includes('fetch')) {
    const isOffline = typeof navigator !== 'undefined' && !navigator.onLine;
    return new ApiError({
      code: isOffline ? ApiErrorCode.OFFLINE : ApiErrorCode.NETWORK_ERROR,
      message: isOffline ? 'You are offline' : 'Network connection failed',
      status: 0,
      retryable: true,
      requestId,
      originalError: error,
    });
  }

  // Already an ApiError
  if (isApiError(error)) {
    return error;
  }

  // Unknown error
  return new ApiError({
    code: ApiErrorCode.UNKNOWN,
    message:
      error instanceof Error ? error.message : 'An unexpected error occurred',
    status: 0,
    retryable: false,
    requestId,
    originalError: error,
  });
}

/**
 * Map HTTP status code to error code
 */
function mapStatusToErrorCode(
  status: number,
  response?: ApiErrorResponse,
  headers?: Headers
): ApiErrorCode {
  // Check for specific error codes in response
  if (response?.error) {
    const errorCode = response.error.toUpperCase();
    if (errorCode.includes('SCOPE')) return ApiErrorCode.INSUFFICIENT_SCOPE;
    if (errorCode.includes('PERMISSION'))
      return ApiErrorCode.INSUFFICIENT_PERMISSIONS;
    if (errorCode.includes('EXPIRED')) return ApiErrorCode.TOKEN_EXPIRED;
    if (errorCode.includes('INVALID') && errorCode.includes('TOKEN'))
      return ApiErrorCode.TOKEN_INVALID;
    if (errorCode.includes('REVOKED')) return ApiErrorCode.TOKEN_REVOKED;
  }

  // Check WWW-Authenticate header for OAuth errors
  const wwwAuth = headers?.get('WWW-Authenticate');
  if (wwwAuth?.includes('insufficient_scope')) {
    return ApiErrorCode.INSUFFICIENT_SCOPE;
  }

  switch (status) {
    case 400:
      return ApiErrorCode.BAD_REQUEST;
    case 401:
      return ApiErrorCode.UNAUTHORIZED;
    case 403:
      return ApiErrorCode.FORBIDDEN;
    case 404:
      return ApiErrorCode.NOT_FOUND;
    case 409:
      return ApiErrorCode.CONFLICT;
    case 413:
      return ApiErrorCode.PAYLOAD_TOO_LARGE;
    case 422:
      return ApiErrorCode.VALIDATION_ERROR;
    case 429:
      return ApiErrorCode.RATE_LIMITED;
    case 500:
      return ApiErrorCode.INTERNAL_SERVER_ERROR;
    case 503:
      return ApiErrorCode.SERVICE_UNAVAILABLE;
    case 504:
      return ApiErrorCode.GATEWAY_TIMEOUT;
    default:
      return status >= 500
        ? ApiErrorCode.INTERNAL_SERVER_ERROR
        : ApiErrorCode.UNKNOWN;
  }
}

/**
 * Get default error message for HTTP status
 */
function getDefaultMessage(status: number): string {
  switch (status) {
    case 400:
      return 'Bad request';
    case 401:
      return 'Authentication required';
    case 403:
      return 'Access denied';
    case 404:
      return 'Resource not found';
    case 409:
      return 'Conflict with existing resource';
    case 413:
      return 'Request payload too large';
    case 422:
      return 'Validation failed';
    case 429:
      return 'Too many requests';
    case 500:
      return 'Internal server error';
    case 503:
      return 'Service temporarily unavailable';
    case 504:
      return 'Gateway timeout';
    default:
      return 'An error occurred';
  }
}
