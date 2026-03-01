import { Authentication } from './auth';
import {
  ApiConfig,
  buildQueryString,
  getApiConfig,
  RequestOptions,
  UploadOptions,
} from './config';
import {
  ApiError,
  ApiErrorCode,
  createApiErrorFromException,
  createApiErrorFromResponse,
} from './errors';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface ActiveRequest {
  controller: AbortController;
  startTime: number;
}

export interface ApiClientConfig extends Partial<ApiConfig> {
  authentication?: Authentication;
}

export class ApiClient {
  private config: ApiConfig;
  private readonly authentication?: Authentication;
  private activeRequests = new Map<string, ActiveRequest>();

  constructor(config?: ApiClientConfig) {
    const defaultConfig = getApiConfig();
    this.config = {
      ...defaultConfig,
      ...config,
    };
    this.authentication = config?.authentication;
  }

  async get<T>(path: string, options?: RequestOptions): Promise<T> {
    return this.request<T>('GET', path, undefined, options);
  }

  async post<T>(
    path: string,
    body?: unknown,
    options?: RequestOptions
  ): Promise<T> {
    return this.request<T>('POST', path, body, options);
  }

  async put<T>(
    path: string,
    body?: unknown,
    options?: RequestOptions
  ): Promise<T> {
    return this.request<T>('PUT', path, body, options);
  }

  async patch<T>(
    path: string,
    body?: unknown,
    options?: RequestOptions
  ): Promise<T> {
    return this.request<T>('PATCH', path, body, options);
  }

  async delete<T>(path: string, options?: RequestOptions): Promise<T> {
    return this.request<T>('DELETE', path, undefined, options);
  }

  async deleteWithStatus(
    path: string,
    options?: RequestOptions
  ): Promise<boolean> {
    const response = await this.requestRaw('DELETE', path, undefined, options);
    return response.ok;
  }

  async getBlob(path: string, options?: RequestOptions): Promise<Blob> {
    return this.request<Blob>('GET', path, undefined, {
      ...options,
      responseType: 'blob',
    });
  }

  async getStream(path: string, options?: RequestOptions): Promise<Response> {
    return this.requestRaw('GET', path, undefined, options);
  }

  async getEventStream(
    path: string,
    options?: { signal?: AbortSignal; headers?: Record<string, string> }
  ): Promise<Response> {
    const url = this.buildUrl(path);
    const authHeaders = await this.getAuthHeaders(false);

    const headers: Record<string, string> = {
      Accept: 'text/event-stream',
      'Cache-Control': 'no-cache',
      'InvoiceLeaf-Timezone': this.getTimezone(),
      'InvoiceLeaf-App': this.config.appId,
      'InvoiceLeaf-Version': this.config.appVersion,
      ...authHeaders,
      ...options?.headers,
    };

    const response = await fetch(url, {
      method: 'GET',
      headers,
      signal: options?.signal,
    });

    if (!response.ok) {
      throw await createApiErrorFromResponse(response);
    }

    return response;
  }

  getBaseUrl(): string {
    return this.config.baseUrl;
  }

  async uploadFile<T>(
    path: string,
    file: File,
    additionalData?: Record<string, string | Blob>,
    options?: UploadOptions
  ): Promise<T> {
    const formData = new FormData();
    formData.append(options?.fieldName || 'file', file, file.name);

    if (additionalData) {
      for (const [key, value] of Object.entries(additionalData)) {
        formData.append(key, value);
      }
    }

    return this.uploadFormData<T>(path, formData, options);
  }

  async uploadFiles<T>(
    path: string,
    files: File[],
    additionalData?: Record<string, string | Blob>,
    options?: UploadOptions
  ): Promise<T> {
    const formData = new FormData();
    const fieldName = options?.fieldName || 'files';

    for (const file of files) {
      formData.append(fieldName, file, file.name);
    }

    if (additionalData) {
      for (const [key, value] of Object.entries(additionalData)) {
        formData.append(key, value);
      }
    }

    return this.uploadFormData<T>(path, formData, options);
  }

  async uploadFormData<T>(
    path: string,
    formData: FormData,
    options?: UploadOptions & { method?: 'POST' | 'PUT' }
  ): Promise<T> {
    if (options?.onProgress) {
      return this.uploadWithProgress(path, formData, options);
    }

    const method = options?.method || 'POST';
    return this.request<T>(method, path, formData, options);
  }

  async downloadFile(path: string, options?: RequestOptions): Promise<Blob> {
    return this.request<Blob>('GET', path, undefined, {
      ...options,
      responseType: 'blob',
    });
  }

  cancelRequest(requestId: string): boolean {
    const request = this.activeRequests.get(requestId);
    if (!request) {
      return false;
    }

    request.controller.abort();
    this.activeRequests.delete(requestId);
    return true;
  }

  cancelAllRequests(): void {
    for (const request of this.activeRequests.values()) {
      request.controller.abort();
    }
    this.activeRequests.clear();
  }

  private async uploadWithProgress<T>(
    path: string,
    formData: FormData,
    options: UploadOptions & { method?: 'POST' | 'PUT' }
  ): Promise<T> {
    if (typeof XMLHttpRequest === 'undefined') {
      // Runtime does not support upload progress callbacks.
      const { onProgress, ...fallbackOptions } = options;
      void onProgress;
      return this.uploadFormData(path, formData, fallbackOptions);
    }

    return new Promise(async (resolve, reject) => {
      const xhr = new XMLHttpRequest();
      const url = this.buildUrl(path, options.params);

      const authHeaders = await this.getAuthHeaders(Boolean(options.skipAuth));

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable && options.onProgress) {
          options.onProgress({
            loaded: event.loaded,
            total: event.total,
            percentage: Math.round((event.loaded / event.total) * 100),
          });
        }
      };

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            resolve(JSON.parse(xhr.responseText) as T);
          } catch {
            resolve(xhr.responseText as T);
          }
          return;
        }

        reject(
          new ApiError({
            code: this.mapStatusToErrorCode(xhr.status),
            message: 'Upload failed',
            status: xhr.status,
            retryable: xhr.status >= 500,
          })
        );
      };

      xhr.onerror = () => {
        reject(
          new ApiError({
            code: ApiErrorCode.NETWORK_ERROR,
            message: 'Network error during upload',
            status: 0,
            retryable: true,
          })
        );
      };

      xhr.ontimeout = () => {
        reject(
          new ApiError({
            code: ApiErrorCode.TIMEOUT,
            message: 'Upload timed out',
            status: 0,
            retryable: true,
          })
        );
      };

      if (options.signal) {
        options.signal.addEventListener('abort', () => {
          xhr.abort();
          reject(
            new ApiError({
              code: ApiErrorCode.ABORTED,
              message: 'Upload cancelled',
              status: 0,
              retryable: false,
            })
          );
        });
      }

      xhr.open(options.method || 'POST', url);
      xhr.timeout = options.timeout || 120000;

      for (const [key, value] of Object.entries(authHeaders)) {
        xhr.setRequestHeader(key, value);
      }

      xhr.setRequestHeader('InvoiceLeaf-Timezone', this.getTimezone());
      xhr.setRequestHeader('InvoiceLeaf-App', this.config.appId);
      xhr.setRequestHeader('InvoiceLeaf-Version', this.config.appVersion);

      xhr.send(formData);
    });
  }

  private async request<T>(
    method: HttpMethod,
    path: string,
    body?: unknown,
    options?: RequestOptions
  ): Promise<T> {
    const response = await this.requestRaw(method, path, body, options);
    const responseType = options?.responseType || 'json';

    if (responseType === 'blob') {
      return (await response.blob()) as T;
    }

    if (responseType === 'text') {
      return (await response.text()) as T;
    }

    const contentLength = response.headers.get('content-length');
    if (contentLength === '0' || response.status === 204) {
      return undefined as T;
    }

    return response.json() as Promise<T>;
  }

  private async requestRaw(
    method: HttpMethod,
    path: string,
    body?: unknown,
    options?: RequestOptions
  ): Promise<Response> {
    const requestId = options?.requestId || this.generateRequestId();
    const timeout = options?.timeout || this.config.defaultTimeout;
    const retries = options?.retries ?? this.config.defaultRetries;

    const url = this.buildUrl(path, options?.params);

    try {
      return await this.executeWithRetry(
        async () => {
          const controller = new AbortController();
          this.activeRequests.set(requestId, {
            controller,
            startTime: Date.now(),
          });

          const signal = options?.signal
            ? this.combineAbortSignals(controller.signal, options.signal)
            : controller.signal;

          let timeoutTriggered = false;
          const timeoutId = setTimeout(() => {
            timeoutTriggered = true;
            controller.abort();
          }, timeout);

          try {
            const authHeaders = await this.getAuthHeaders(Boolean(options?.skipAuth));
            const headers = this.buildHeaders(authHeaders, body, options?.headers);

            const response = await fetch(url, {
              method,
              headers,
              body: this.serializeBody(body),
              signal,
            });

            if (!response.ok) {
              throw await createApiErrorFromResponse(response, requestId);
            }

            return response;
          } catch (error) {
            if (
              timeoutTriggered &&
              error instanceof Error &&
              error.name === 'AbortError'
            ) {
              throw new ApiError({
                code: ApiErrorCode.TIMEOUT,
                message: `Request timed out after ${timeout}ms`,
                status: 0,
                retryable: true,
                requestId,
                originalError: error,
              });
            }

            if (error instanceof ApiError) {
              throw error;
            }

            throw createApiErrorFromException(error, requestId);
          } finally {
            clearTimeout(timeoutId);
          }
        },
        retries,
        options?.retryDelay || this.config.retryDelay
      );
    } finally {
      this.activeRequests.delete(requestId);
    }
  }

  private async executeWithRetry<T>(
    fn: () => Promise<T>,
    retries: number,
    retryDelay: number
  ): Promise<T> {
    let lastError: unknown;

    for (let attempt = 0; attempt <= retries; attempt += 1) {
      try {
        return await fn();
      } catch (error) {
        lastError = error;

        const isApiError = error instanceof ApiError;
        const retryable = isApiError
          ? error.retryable && error.code !== ApiErrorCode.ABORTED
          : true;

        if (!retryable || attempt === retries) {
          throw error;
        }

        const delay = retryDelay * Math.pow(2, attempt);
        await this.sleep(delay);
      }
    }

    throw lastError;
  }

  private buildUrl(
    path: string,
    params?: Record<string, string | number | boolean | string[] | undefined>
  ): string {
    if (path.startsWith('http://') || path.startsWith('https://')) {
      return `${path}${buildQueryString(params)}`;
    }

    const cleanPath = path.startsWith('/') ? path.slice(1) : path;
    const baseUrl = this.config.baseUrl.endsWith('/')
      ? this.config.baseUrl
      : `${this.config.baseUrl}/`;

    return `${baseUrl}${cleanPath}${buildQueryString(params)}`;
  }

  private buildHeaders(
    authHeaders: Record<string, string>,
    body: unknown,
    customHeaders?: Record<string, string>
  ): HeadersInit {
    const headers: Record<string, string> = {
      'InvoiceLeaf-Timezone': this.getTimezone(),
      'InvoiceLeaf-App': this.config.appId,
      'InvoiceLeaf-Version': this.config.appVersion,
      ...authHeaders,
      ...customHeaders,
    };

    if (body !== undefined && body !== null && !(body instanceof FormData)) {
      headers['Content-Type'] = headers['Content-Type'] || 'application/json';
    }

    return headers;
  }

  private serializeBody(body: unknown): BodyInit | undefined {
    if (body === undefined || body === null) {
      return undefined;
    }

    if (
      body instanceof FormData ||
      body instanceof Blob ||
      typeof body === 'string' ||
      body instanceof URLSearchParams
    ) {
      return body;
    }

    return JSON.stringify(body);
  }

  private async getAuthHeaders(skipAuth: boolean): Promise<Record<string, string>> {
    if (skipAuth || !this.authentication) {
      return {};
    }

    return this.authentication.getAuthHeaders();
  }

  private getTimezone(): string {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    } catch {
      return 'UTC';
    }
  }

  private generateRequestId(): string {
    return `req_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
  }

  private combineAbortSignals(
    signal1: AbortSignal,
    signal2: AbortSignal
  ): AbortSignal {
    const controller = new AbortController();

    const abort = () => controller.abort();
    signal1.addEventListener('abort', abort);
    signal2.addEventListener('abort', abort);

    return controller.signal;
  }

  private mapStatusToErrorCode(status: number): ApiErrorCode {
    switch (status) {
      case 400:
        return ApiErrorCode.BAD_REQUEST;
      case 401:
        return ApiErrorCode.UNAUTHORIZED;
      case 403:
        return ApiErrorCode.FORBIDDEN;
      case 404:
        return ApiErrorCode.NOT_FOUND;
      case 429:
        return ApiErrorCode.RATE_LIMITED;
      default:
        return status >= 500
          ? ApiErrorCode.INTERNAL_SERVER_ERROR
          : ApiErrorCode.UNKNOWN;
    }
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
