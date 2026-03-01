/**
 * API Key Types
 * API key management for programmatic access
 * Matches ApiKeyDto.java, ApiKeyCreateRequest.java, ApiKeyResponse.java, ApiKeyList.java
 */

/**
 * API Key DTO (excludes secret)
 * Matches ApiKeyDto.java
 */
export interface ApiKey {
  id?: string;
  name?: string;
  prefix?: string;
  active?: boolean;
  lastUsed?: number;
  expiresAt?: number;
  usageCount?: number;
  created?: number;
}

/**
 * API Key creation request
 * Matches ApiKeyCreateRequest.java
 */
export interface ApiKeyCreateRequest {
  name?: string;
  expiresAt?: number;
}

/**
 * API Key creation response (includes full secret)
 * The apiKey is ONLY returned once at creation time
 * Matches ApiKeyResponse.java
 */
export interface ApiKeyResponse {
  id?: string;
  name?: string;
  apiKey?: string;
  prefix?: string;
  expiresAt?: number;
  created?: number;
}

/**
 * API Key list response
 * Matches ApiKeyList.java
 */
export interface ApiKeyList {
  items?: ApiKey[];
  total?: number;
}
