export interface ApiConfig {
  baseUrl: string;
  defaultTimeout: number;
  defaultRetries: number;
  retryDelay: number;
  appVersion: string;
  appId: string;
}

export interface RequestOptions {
  timeout?: number;
  retries?: number;
  retryDelay?: number;
  skipAuth?: boolean;
  signal?: AbortSignal;
  headers?: Record<string, string>;
  responseType?: 'json' | 'blob' | 'text';
  params?: Record<string, string | number | boolean | string[] | undefined>;
  requestId?: string;
  background?: boolean;
}

export interface UploadProgress {
  loaded: number;
  total?: number;
  percentage: number;
}

export interface UploadOptions extends RequestOptions {
  onProgress?: (progress: UploadProgress) => void;
  fieldName?: string;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sort?: string;
  order?: 'asc' | 'desc';
}

export const COLD_START_OPTIONS: Partial<RequestOptions> = {
  timeout: 90000,
  retries: 3,
  retryDelay: 3000,
};

export function getApiConfig(): ApiConfig {
  return {
    baseUrl: process.env.INVOICELEAF_API_URL || 'https://api.invoiceleaf.com/v1/',
    defaultTimeout: 30000,
    defaultRetries: 2,
    retryDelay: 1000,
    appVersion: process.env.INVOICELEAF_APP_VERSION || '1.0.0',
    appId: 'InvoiceLeaf-TypeScript-SDK',
  };
}

export function buildQueryString(
  params?: Record<string, string | number | boolean | string[] | undefined>
): string {
  if (!params) {
    return '';
  }

  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) {
      continue;
    }

    if (Array.isArray(value)) {
      for (const item of value) {
        searchParams.append(key, String(item));
      }
    } else {
      searchParams.set(key, String(value));
    }
  }

  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : '';
}
