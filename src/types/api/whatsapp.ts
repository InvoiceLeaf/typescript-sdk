/**
 * WhatsApp account-linking API types
 */

/**
 * Response after initiating a WhatsApp link flow.
 */
export interface WhatsAppLinkInitiateResponse {
  token: string;
  verifyCode: string;
  waMeLink: string;
  expiresAt: number;
}

/**
 * Public status for a WhatsApp auth token.
 */
export interface WhatsAppAuthTokenStatus {
  valid: boolean;
  consumed: boolean;
  phoneResolved: boolean;
  purpose?: string;
  expiresAt: number;
}

/**
 * Request payload for consuming a WhatsApp link token.
 */
export interface WhatsAppConsumeTokenRequest {
  verifyCode: string;
  spaceId?: string;
}

/**
 * Response after consuming a WhatsApp auth token and linking a user.
 */
export interface WhatsAppLinkConsumeResponse {
  linked: boolean;
  activeSpaceId?: string;
  waPhoneNumber?: string;
  integrationStatus?: string;
  integrationInstallationId?: string;
}

/**
 * Basic status of a WhatsApp link.
 */
export interface WhatsAppLinkStatus {
  linked: boolean;
  waPhoneNumber?: string;
  waProfileName?: string;
  status?: string;
  tier?: string;
}

/**
 * Delivery statistics for WhatsApp messages.
 */
export interface WhatsAppDeliveryStats {
  sent: number;
  delivered: number;
  read: number;
  failed: number;
}

/**
 * Detailed WhatsApp link info with delivery statistics.
 */
export interface WhatsAppLinkInfo {
  linked: boolean;
  waPhoneNumber?: string;
  waProfileName?: string;
  status?: string;
  tier?: string;
  lastInteractionAt?: number;
  linkedAt?: number;
  deliveryStats?: WhatsAppDeliveryStats;
}
