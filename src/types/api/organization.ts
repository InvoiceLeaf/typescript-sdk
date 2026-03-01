/**
 * Organization Types
 * Organization management, members, and billing
 * Matches OrganizationDto.java, OrganizationCreateDto.java, OrganizationUpdateDto.java,
 * OrganizationPermissionDto.java, OrganizationMemberDto.java, StripePaymentDto.java
 */

import { ListParams } from './common';
import type { PublicProfile } from './profile';

/**
 * Organization permission DTO
 * Matches OrganizationPermissionDto.java
 */
export interface OrganizationPermission {
  permission?: number;
  canManageBilling?: boolean;
  canCreateSpaces?: boolean;
  canManageMembers?: boolean;
  canEditOrganization?: boolean;
  isOwner?: boolean;
}

/**
 * Organization DTO
 * Matches OrganizationDto.java
 */
export interface Organization {
  id?: string;
  name?: string;
  logoUrl?: string;
  color?: string;
  billingEmail?: string;
  billingName?: string;
  billingAddress?: string;
  taxId?: string;
  country?: string;
  planName?: string;
  maxSpaces?: number;
  maxUsersPerSpace?: number;
  maxDocuments?: number;
  status?: string;
  periodStart?: string;
  periodEnd?: string;
  trialEnd?: string;
  canceledAt?: string;
  accessible?: boolean;
  trialExpired?: boolean;
  trialDaysRemaining?: number;
  currentSpaces?: number;
  currentDocumentsThisMonth?: number;
  permission?: OrganizationPermission;
  userId?: string;
  lastUpdate?: number;
  created?: number;
  deleted?: boolean;
}

/**
 * Organization creation DTO
 * Matches OrganizationCreateDto.java
 */
export interface OrganizationCreateDto {
  name?: string;
  billingEmail?: string;
  billingName?: string;
  billingAddress?: string;
  taxId?: string;
  country?: string;
}

/**
 * Organization update DTO
 * Matches OrganizationUpdateDto.java
 */
export interface OrganizationUpdateDto {
  name?: string;
  color?: string;
  billingEmail?: string;
  billingName?: string;
  billingAddress?: string;
  taxId?: string;
  country?: string;
}

/**
 * Organization member DTO
 * Matches OrganizationMemberDto.java
 */
export interface OrganizationMember {
  id?: string;
  organizationId?: string;
  userId?: string;
  permission?: number;
  canManageBilling?: boolean;
  canCreateSpaces?: boolean;
  canManageMembers?: boolean;
  isOwner?: boolean;
  invitedAt?: string;
  acceptedAt?: string;
  invitedBy?: string;
  isPending?: boolean;
  profile?: PublicProfile;
  lastUpdate?: number;
  created?: number;
  deleted?: boolean;
}

/**
 * Organization member creation DTO
 * Matches OrganizationMemberCreateDto.java
 */
export interface OrganizationMemberCreateDto {
  email?: string;
  permission?: number;
}

/**
 * Organization member update DTO
 * Matches OrganizationMemberUpdateDto.java
 */
export interface OrganizationMemberUpdateDto {
  permission?: number;
}

/**
 * Stripe payment DTO
 * Matches StripePaymentDto.java
 */
export interface StripePayment {
  id?: string;
  organizationId?: string;
  invoiceNumber?: string;
  invoicePdf?: string;
  invoiceUrl?: string;
  currency?: string;
  amountPaid?: number;
  amountDue?: number;
  subtotal?: number;
  tax?: number;
  description?: string;
  periodStart?: string;
  periodEnd?: string;
  status?: string;
  paidAt?: string;
  lastUpdate?: number;
  created?: number;
}

/**
 * Organization list response
 * Matches OrganizationList.java
 */
export interface OrganizationList {
  items?: Organization[];
  params?: ListParams;
}

/**
 * Organization member list response
 * Matches OrganizationMemberList.java
 */
export interface OrganizationMemberList {
  items?: OrganizationMember[];
  params?: ListParams;
}

/**
 * Stripe payment list response
 * Matches StripePaymentList.java
 */
export interface StripePaymentList {
  items?: StripePayment[];
  params?: ListParams;
}

/**
 * Organization Admin DTO
 * Contains all organization data including Stripe IDs and internal fields
 * that are not exposed in the regular OrganizationDto.
 * Only used by admin endpoints.
 * Matches OrganizationAdminDto.java
 */
export interface OrganizationAdmin {
  id?: string;
  name?: string;
  logoUrl?: string;
  color?: string;

  // Billing contact
  billingEmail?: string;
  billingName?: string;
  billingAddress?: string;
  taxId?: string;
  country?: string;

  // Stripe integration (exposed in admin DTO)
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  stripePriceId?: string;
  planName?: string;

  // Plan limits
  maxSpaces?: number;
  maxUsersPerSpace?: number;
  maxDocuments?: number;

  // Subscription status
  status?: string;
  periodStart?: string;
  periodEnd?: string;
  trialEnd?: string;
  canceledAt?: string;
  cancelReason?: string;

  // Access status (computed fields)
  accessible?: boolean;
  trialExpired?: boolean;
  trialDaysRemaining?: number;

  // Current usage
  currentSpaces?: number;
  currentDocumentsThisMonth?: number;

  // Audit
  userId?: string;
  deleted?: boolean;
  lastUpdate?: number;
  created?: number;
}

/**
 * Organization admin list response
 * Matches OrganizationAdminList.java
 */
export interface OrganizationAdminList {
  items?: OrganizationAdmin[];
  params?: ListParams;
}

/**
 * Query parameters for admin organization search endpoint.
 * Extends ListParams with organization-specific filters.
 * Matches OrganizationListParams.java
 */
export interface OrganizationListParams extends ListParams {
  /** Filter by organization status (active, trialing, canceled, inactive, past_due) */
  status?: string;
  /** Filter by deleted flag. If undefined, returns all. If true, returns only deleted. If false, returns only non-deleted. */
  deleted?: boolean;
}

/**
 * Organization statistics DTO
 * Contains aggregated statistics for an organization.
 * Matches OrganizationStatsDto.java
 */
export interface OrganizationStats {
  organizationId?: string;
  spaceCount?: number;
  documentCount?: number;
  memberCount?: number;
}

/**
 * Organization admin update DTO
 * For admin-level organization updates including Stripe and status fields.
 * Matches OrganizationAdminUpdateDto.java
 */
export interface OrganizationAdminUpdateDto {
  name?: string;
  color?: string;
  billingEmail?: string;
  billingName?: string;
  billingAddress?: string;
  taxId?: string;
  country?: string;
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  stripePriceId?: string;
  planName?: string;
  maxSpaces?: number;
  maxUsersPerSpace?: number;
  maxDocuments?: number;
  status?: string;
  periodStart?: string;
  periodEnd?: string;
  trialEnd?: string;
  canceledAt?: string;
  cancelReason?: string;
}
