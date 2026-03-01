/**
 * Setup Types
 * Initial workspace setup for new users
 * Matches SetupStatusDto.java, SetupTemplateDto.java, SetupMemberDto.java, SetupResultDto.java
 */

import type { Organization } from './organization';
import type { Space } from './space';
import type { PublicProfile } from './profile';

/**
 * Setup status DTO
 * Matches SetupStatusDto.java
 */
export interface SetupStatusDto {
  needsSetup?: boolean;
  defaultSpaceId?: string;
}

/**
 * Setup member invitation DTO
 * Matches SetupMemberDto.java
 */
export interface SetupMemberDto {
  email?: string;
  firstname?: string;
  lastname?: string;
  role?: string;
}

/**
 * Setup template DTO
 * Matches SetupTemplateDto.java
 */
export interface SetupTemplateDto {
  organizationName?: string;
  billingEmail?: string;
  billingName?: string;
  billingAddress?: string;
  taxId?: string;
  country?: string;
  spaceName?: string;
  spaceDescription?: string;
  spaceColor?: number;
  categoryNames?: string[];
  tagNames?: string[];
  members?: SetupMemberDto[];
}

/**
 * Setup result DTO
 * Matches SetupResultDto.java
 */
export interface SetupResultDto {
  organization?: Organization;
  space?: Space;
  profile?: PublicProfile;
  categoriesCreated?: number;
  tagsCreated?: number;
  invitationsSent?: number;
  invitedEmails?: string[];
}

// Type aliases for service compatibility
export type SetupStatus = SetupStatusDto;
export type SetupTemplate = SetupTemplateDto;
export type SetupResult = SetupResultDto;
export type SetupMember = SetupMemberDto;
