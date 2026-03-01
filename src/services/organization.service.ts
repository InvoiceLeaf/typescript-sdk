/**
 * Organization API Service
 * Operations for organization, member, and billing management
 */

import type { ApiClient } from '../client';
import type { RequestOptions, UploadProgress } from '../config';
import type {
  Organization,
  OrganizationCreateDto,
  OrganizationUpdateDto,
  OrganizationList,
  OrganizationMember,
  OrganizationMemberCreateDto,
  OrganizationMemberUpdateDto,
  OrganizationMemberList,
  StripePayment,
  StripePaymentList,
  ListParams,
  OrganizationAdmin,
  OrganizationAdminList,
  OrganizationAdminUpdateDto,
  OrganizationListParams,
  OrganizationStats,
} from '../types/api';

const BASE_PATH = '/organizations';

/**
 * Organization API endpoints
 */
export const create = (apiClient: ApiClient) => ({
  // ==================== Organization CRUD ====================

  /**
   * List all organizations the current user is a member of
   * @param params - Pagination and sorting options
   * @param options - Request options (timeout, retries, etc.)
   * @returns Paginated list of organizations
   */
  list: async (
    params?: ListParams,
    options?: RequestOptions
  ): Promise<OrganizationList> => {
    const queryParams = new URLSearchParams();
    if (params?.sort) queryParams.set('sort', params.sort);
    if (params?.order) queryParams.set('order', params.order);
    if (params?.page !== undefined)
      queryParams.set('page', params.page.toString());
    if (params?.limit !== undefined)
      queryParams.set('limit', params.limit.toString());

    const query = queryParams.toString();
    return apiClient.get<OrganizationList>(
      `${BASE_PATH}${query ? `?${query}` : ''}`,
      options
    );
  },

  /**
   * Create a new organization
   * The authenticated user automatically becomes the owner
   * @param data - Organization creation data
   * @returns The created organization
   */
  create: async (data: OrganizationCreateDto): Promise<Organization> => {
    return apiClient.post<Organization>(BASE_PATH, data);
  },

  /**
   * Get an organization by ID
   * User must be a member of the organization
   * @param id - Organization ID
   * @returns The organization
   */
  get: async (id: string): Promise<Organization> => {
    return apiClient.get<Organization>(`${BASE_PATH}/${id}`);
  },

  /**
   * Update an organization
   * Requires ADMIN permission
   * @param id - Organization ID
   * @param data - Update data
   * @returns The updated organization
   */
  update: async (
    id: string,
    data: OrganizationUpdateDto
  ): Promise<Organization> => {
    return apiClient.put<Organization>(`${BASE_PATH}/${id}`, data);
  },

  /**
   * Update an organization with optional logo upload
   * Requires ADMIN permission
   * @param id - Organization ID
   * @param data - Update data
   * @param logo - Optional logo file
   * @param onProgress - Optional progress callback
   * @returns The updated organization
   */
  updateWithLogo: async (
    id: string,
    data: OrganizationUpdateDto,
    logo?: File,
    onProgress?: (progress: UploadProgress) => void
  ): Promise<Organization> => {
    const formData = new FormData();
    formData.append(
      'organization',
      new Blob([JSON.stringify(data)], { type: 'application/json' })
    );
    if (logo) {
      formData.append('file', logo);
    }
    return apiClient.uploadFormData<Organization>(
      `${BASE_PATH}/${id}/logo`,
      formData,
      {
        method: 'PUT',
        onProgress,
      }
    );
  },

  /**
   * Delete an organization
   * Only the owner can delete
   * @param id - Organization ID
   */
  delete: async (id: string): Promise<void> => {
    return apiClient.delete(`${BASE_PATH}/${id}`);
  },

  // ==================== Member Management ====================

  /**
   * List all members of an organization
   * @param organizationId - Organization ID
   * @param params - Pagination and sorting options
   * @returns Paginated list of members
   */
  listMembers: async (
    organizationId: string,
    params?: ListParams
  ): Promise<OrganizationMemberList> => {
    const queryParams = new URLSearchParams();
    if (params?.sort) queryParams.set('sort', params.sort);
    if (params?.order) queryParams.set('order', params.order);
    if (params?.page !== undefined)
      queryParams.set('page', params.page.toString());
    if (params?.limit !== undefined)
      queryParams.set('limit', params.limit.toString());

    const query = queryParams.toString();
    return apiClient.get<OrganizationMemberList>(
      `${BASE_PATH}/${organizationId}/members${query ? `?${query}` : ''}`
    );
  },

  /**
   * Invite a new member to the organization
   * Requires ADMIN permission
   * @param organizationId - Organization ID
   * @param data - Member invitation data
   * @returns The invited member
   */
  inviteMember: async (
    organizationId: string,
    data: OrganizationMemberCreateDto
  ): Promise<OrganizationMember> => {
    return apiClient.post<OrganizationMember>(
      `${BASE_PATH}/${organizationId}/members`,
      data
    );
  },

  /**
   * Update a member's permission
   * Requires ADMIN permission. Cannot change owner
   * @param organizationId - Organization ID
   * @param memberId - Member ID
   * @param data - Updated permission
   * @returns The updated member
   */
  updateMember: async (
    organizationId: string,
    memberId: string,
    data: OrganizationMemberUpdateDto
  ): Promise<OrganizationMember> => {
    return apiClient.put<OrganizationMember>(
      `${BASE_PATH}/${organizationId}/members/${memberId}`,
      data
    );
  },

  /**
   * Remove a member from the organization
   * Requires ADMIN permission. Cannot remove owner
   * @param organizationId - Organization ID
   * @param memberId - Member ID
   */
  removeMember: async (
    organizationId: string,
    memberId: string
  ): Promise<void> => {
    return apiClient.delete(
      `${BASE_PATH}/${organizationId}/members/${memberId}`
    );
  },

  // ==================== Payment History ====================

  /**
   * List payment history for the organization
   * Requires BILLING permission
   * @param organizationId - Organization ID
   * @param params - Pagination and sorting options
   * @returns Paginated list of payments
   */
  listPayments: async (
    organizationId: string,
    params?: ListParams
  ): Promise<StripePaymentList> => {
    const queryParams = new URLSearchParams();
    if (params?.sort) queryParams.set('sort', params.sort);
    if (params?.order) queryParams.set('order', params.order);
    if (params?.page !== undefined)
      queryParams.set('page', params.page.toString());
    if (params?.limit !== undefined)
      queryParams.set('limit', params.limit.toString());

    const query = queryParams.toString();
    return apiClient.get<StripePaymentList>(
      `${BASE_PATH}/${organizationId}/payments${query ? `?${query}` : ''}`
    );
  },

  /**
   * Get a specific payment record
   * Requires BILLING permission
   * @param organizationId - Organization ID
   * @param paymentId - Payment ID
   * @returns The payment details
   */
  getPayment: async (
    organizationId: string,
    paymentId: string
  ): Promise<StripePayment> => {
    return apiClient.get<StripePayment>(
      `${BASE_PATH}/${organizationId}/payments/${paymentId}`
    );
  },

  // ==================== Admin Endpoints ====================

  /**
   * Search organizations (admin only)
   * @param params - Search, filter, and pagination parameters
   * @param options - Request options (timeout, retries, etc.)
   * @returns Paginated list of organizations with admin details
   */
  adminSearch: async (
    params?: OrganizationListParams,
    options?: RequestOptions
  ): Promise<OrganizationAdminList> => {
    return apiClient.post<OrganizationAdminList>(
      `${BASE_PATH}/admin/search`,
      params ?? {},
      options
    );
  },

  /**
   * Get an organization by ID (admin only)
   * Returns full organization details including Stripe IDs
   * @param id - Organization ID
   * @param options - Request options (timeout, retries, etc.)
   * @returns The organization with admin details
   */
  adminGet: async (
    id: string,
    options?: RequestOptions
  ): Promise<OrganizationAdmin> => {
    return apiClient.get<OrganizationAdmin>(
      `${BASE_PATH}/admin/${encodeURIComponent(id)}`,
      options
    );
  },

  /**
   * Update an organization (admin only)
   * Allows updating all organization fields including Stripe IDs and status
   * @param id - Organization ID
   * @param data - Update data
   * @param options - Request options (timeout, retries, etc.)
   * @returns The updated organization with admin details
   */
  adminUpdate: async (
    id: string,
    data: OrganizationAdminUpdateDto,
    options?: RequestOptions
  ): Promise<OrganizationAdmin> => {
    return apiClient.put<OrganizationAdmin>(
      `${BASE_PATH}/admin/${encodeURIComponent(id)}`,
      data,
      options
    );
  },

  /**
   * Delete an organization (admin only)
   * Removes organization and all associated data
   * @param id - Organization ID
   * @param options - Request options (timeout, retries, etc.)
   */
  adminDelete: async (id: string, options?: RequestOptions): Promise<void> => {
    return apiClient.delete(
      `${BASE_PATH}/admin/${encodeURIComponent(id)}`,
      options
    );
  },

  /**
   * Get organization statistics (admin only)
   * Returns counts for spaces, documents, and members
   * @param id - Organization ID
   * @param options - Request options (timeout, retries, etc.)
   * @returns Organization statistics
   */
  adminGetStats: async (
    id: string,
    options?: RequestOptions
  ): Promise<OrganizationStats> => {
    return apiClient.get<OrganizationStats>(
      `${BASE_PATH}/admin/${encodeURIComponent(id)}/stats`,
      options
    );
  },
});
