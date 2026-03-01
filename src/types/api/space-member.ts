/**
 * Space Member Types
 * Members of a space with permission management
 * Matches SpaceMemberDto.java, SpaceMemberCreateDto.java, SpaceMemberUpdateDto.java, Member.java
 */

import { ListParams } from './common';
import { SpacePermission } from './space';

/**
 * Space Member DTO
 * Matches SpaceMemberDto.java
 */
export interface SpaceMember {
  id?: string;
  userId?: string;
  email?: string;
  firstname?: string;
  lastname?: string;
  imageUrl?: string;
  uploadKey?: string;
  defaultSupplierId?: string;
  defaultReceiverId?: string;
  permission?: SpacePermission;
  lastUpdate?: number;
  created?: number;
}

/**
 * Member creation DTO
 * Matches SpaceMemberCreateDto.java
 */
export interface SpaceMemberCreateDto {
  email?: string;
  firstname?: string;
  lastname?: string;
  uploadKey?: string;
  defaultSupplierId?: string;
  defaultReceiverId?: string;
  permission?: SpacePermission;
}

/**
 * Member update DTO
 * Matches SpaceMemberUpdateDto.java
 */
export interface SpaceMemberUpdateDto {
  firstname?: string;
  lastname?: string;
  uploadKey?: string;
  defaultSupplierId?: string;
  defaultReceiverId?: string;
  permission?: SpacePermission;
}

/**
 * Space member list parameters
 * Matches SpaceMemberListParams.java
 */
export interface SpaceMemberListParams extends ListParams {
  spaceId?: string;
  withoutMe?: boolean;
  deleted?: boolean;
}

/**
 * Space member list response
 * Matches SpaceMemberList.java
 */
export interface SpaceMemberList {
  items?: SpaceMember[];
  params?: ListParams;
}

/**
 * Simple member reference (for colleague lookup)
 * Matches Member.java
 */
export interface Member {
  uid?: string;
  firstname?: string;
  lastname?: string;
  email?: string;
  imageUrl?: string;
  deleted?: boolean;
}

/**
 * Member list response
 * Matches MemberList.java
 */
export interface MemberList {
  items?: Member[];
  params?: ListParams;
}
