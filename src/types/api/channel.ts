/**
 * Unified Channel API types
 */

/**
 * A linked messaging channel (e.g. WhatsApp, Telegram).
 */
export interface ChannelLink {
  id: string;
  channelType: string;
  channelUserId: string;
  status: string;
  activeSpaceId: string;
  created: number;
}

/**
 * Public status for a channel auth token.
 */
export interface ChannelAuthTokenStatus {
  valid: boolean;
  consumed: boolean;
  purpose?: string;
  expiresAt: number;
  channelType: string;
}

/**
 * Request payload for consuming a channel link token.
 */
export interface ChannelAuthConsumeRequest {
  token: string;
  spaceId?: string;
  channelType?: string;
}

/**
 * Response after consuming a channel auth token and linking a user.
 */
export interface ChannelLinkConsumeResponse {
  linked: boolean;
  activeSpaceId?: string;
  channelType?: string;
  channelUserId?: string;
  integrationStatus?: string;
  integrationInstallationId?: string;
}
