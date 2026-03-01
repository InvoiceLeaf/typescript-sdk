/**
 * OAuth 2.1 Types
 * Types for OAuth authorization and consent flow
 * Matches backend OAuth DTOs
 */

/**
 * OAuth consent request data
 * Returned by GET /oauth2/authorize when consent is required
 * Matches OAuthConsentDto.java
 */
export interface OAuthConsentRequest {
  /** Client identifier */
  clientId: string;
  /** Display name of the application */
  clientName: string;
  /** Application homepage URL */
  clientUri?: string;
  /** Application logo URL */
  logoUri?: string;
  /** Terms of service URL */
  tosUri?: string;
  /** Privacy policy URL */
  policyUri?: string;
  /** Redirect URI for after consent */
  redirectUri: string;
  /** CSRF state token */
  state?: string;
  /** PKCE code challenge */
  codeChallenge: string;
  /** PKCE code challenge method (always S256) */
  codeChallengeMethod: string;
  /** OpenID Connect nonce */
  nonce?: string;
}

/**
 * OAuth authorization parameters
 * Query parameters for GET /oauth2/authorize
 */
export interface OAuthAuthorizeParams {
  /** Response type (must be 'code') */
  response_type: string;
  /** Client identifier */
  client_id: string;
  /** Redirect URI (must match registered URI) */
  redirect_uri: string;
  /** PKCE code challenge */
  code_challenge: string;
  /** PKCE method (must be 'S256') */
  code_challenge_method: string;
  /** Space-separated scopes (optional) */
  scope?: string;
  /** CSRF state token */
  state?: string;
  /** OpenID Connect nonce */
  nonce?: string;
}

/**
 * OAuth consent submission
 * Form data for POST /oauth2/authorize/consent
 */
export interface OAuthConsentSubmission {
  /** Client identifier */
  client_id: string;
  /** Redirect URI */
  redirect_uri: string;
  /** Scope (passed through from original request) */
  scope: string;
  /** CSRF state token */
  state?: string;
  /** PKCE code challenge */
  code_challenge: string;
  /** PKCE code challenge method */
  code_challenge_method: string;
  /** OpenID Connect nonce */
  nonce?: string;
  /** User's decision: 'approve' or 'deny' */
  decision: 'approve' | 'deny';
}

/**
 * OAuth error response
 * Matches RFC 6749 error format
 */
export interface OAuthError {
  /** Error code */
  error: OAuthErrorCode;
  /** Human-readable error description */
  error_description?: string;
  /** URI to error documentation */
  error_uri?: string;
}

/**
 * OAuth error codes
 * Per RFC 6749 Section 4.1.2.1
 */
export type OAuthErrorCode =
  | 'invalid_request'
  | 'unauthorized_client'
  | 'access_denied'
  | 'unsupported_response_type'
  | 'invalid_scope'
  | 'server_error'
  | 'temporarily_unavailable'
  | 'invalid_client'
  | 'invalid_redirect_uri';

/**
 * Authorized application (for consent management)
 * Matches OAuthAuthorizedAppDto.java
 */
export interface OAuthAuthorizedApp {
  /** Client identifier */
  clientId: string;
  /** Application display name */
  clientName: string;
  /** Application logo URL */
  logoUri?: string;
  /** Application homepage URL */
  clientUri?: string;
  /** When consent was first granted */
  grantedAt: number;
  /** When consent was last updated */
  lastUpdated: number;
}

/**
 * List of authorized applications
 */
export interface OAuthAuthorizedAppList {
  items: OAuthAuthorizedApp[];
}
