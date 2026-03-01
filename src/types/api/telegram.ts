/**
 * Telegram account-linking API types
 */

/**
 * Public status for a Telegram auth token.
 */
export interface TelegramAuthTokenStatus {
  valid: boolean;
  consumed: boolean;
  purpose?: string;
  expiresAt: number;
}

/**
 * Request payload for consuming a Telegram auth token.
 */
export interface TelegramConsumeTokenRequest {
  token: string;
  spaceId?: string;
}

/**
 * Response after consuming a Telegram auth token.
 */
export interface TelegramLinkConsumeResponse {
  linked: boolean;
  activeSpaceId?: string;
  telegramUserId?: string;
  integrationStatus?: string;
  integrationInstallationId?: string;
}
