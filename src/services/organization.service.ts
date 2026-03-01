/**
 * Organization API Service
 */

import type { ApiClient } from '../client';
import type { RequestOptions, UploadProgress } from '../config';
import type {
  ListParams,
  Organization,
  OrganizationCreateDto,
  OrganizationList,
  OrganizationMember,
  OrganizationMemberCreateDto,
  OrganizationMemberList,
  OrganizationMemberUpdateDto,
  OrganizationUpdateDto,
  StripePayment,
  StripePaymentList,
} from '../types/api';

const BASE_PATH = '/organizations';

function toListQuery(params?: ListParams): string {
  const queryParams = new URLSearchParams();
  if (params?.sort) queryParams.set('sort', params.sort);
  if (params?.order) queryParams.set('order', params.order);
  if (params?.page !== undefined) queryParams.set('page', params.page.toString());
  if (params?.limit !== undefined) queryParams.set('limit', params.limit.toString());

  const query = queryParams.toString();
  return query ? `?${query}` : '';
}

export const create = (apiClient: ApiClient) => ({
  list(params?: ListParams, options?: RequestOptions): Promise<OrganizationList> {
    return apiClient.get<OrganizationList>(`${BASE_PATH}${toListQuery(params)}`, options);
  },

  create(data: OrganizationCreateDto, options?: RequestOptions): Promise<Organization> {
    return apiClient.post<Organization>(BASE_PATH, data, options);
  },

  get(id: string, options?: RequestOptions): Promise<Organization> {
    return apiClient.get<Organization>(`${BASE_PATH}/${encodeURIComponent(id)}`, options);
  },

  update(
    id: string,
    data: OrganizationUpdateDto,
    options?: RequestOptions
  ): Promise<Organization> {
    return apiClient.put<Organization>(`${BASE_PATH}/${encodeURIComponent(id)}`, data, options);
  },

  updateWithLogo(
    id: string,
    data: OrganizationUpdateDto,
    logo?: File,
    onProgress?: (progress: UploadProgress) => void,
    options?: RequestOptions
  ): Promise<Organization> {
    const formData = new FormData();
    formData.append('organization', new Blob([JSON.stringify(data)], { type: 'application/json' }));
    if (logo) {
      formData.append('file', logo, logo.name);
    }

    return apiClient.uploadFormData<Organization>(
      `${BASE_PATH}/${encodeURIComponent(id)}/logo`,
      formData,
      {
        ...options,
        method: 'PUT',
        onProgress,
      }
    );
  },

  delete(id: string, options?: RequestOptions): Promise<void> {
    return apiClient.delete<void>(`${BASE_PATH}/${encodeURIComponent(id)}`, options);
  },

  listMembers(
    organizationId: string,
    params?: ListParams,
    options?: RequestOptions
  ): Promise<OrganizationMemberList> {
    return apiClient.get<OrganizationMemberList>(
      `${BASE_PATH}/${encodeURIComponent(organizationId)}/members${toListQuery(params)}`,
      options
    );
  },

  inviteMember(
    organizationId: string,
    data: OrganizationMemberCreateDto,
    options?: RequestOptions
  ): Promise<OrganizationMember> {
    return apiClient.post<OrganizationMember>(
      `${BASE_PATH}/${encodeURIComponent(organizationId)}/members`,
      data,
      options
    );
  },

  updateMember(
    organizationId: string,
    memberId: string,
    data: OrganizationMemberUpdateDto,
    options?: RequestOptions
  ): Promise<OrganizationMember> {
    return apiClient.put<OrganizationMember>(
      `${BASE_PATH}/${encodeURIComponent(organizationId)}/members/${encodeURIComponent(memberId)}`,
      data,
      options
    );
  },

  removeMember(
    organizationId: string,
    memberId: string,
    options?: RequestOptions
  ): Promise<void> {
    return apiClient.delete<void>(
      `${BASE_PATH}/${encodeURIComponent(organizationId)}/members/${encodeURIComponent(memberId)}`,
      options
    );
  },

  listPayments(
    organizationId: string,
    params?: ListParams,
    options?: RequestOptions
  ): Promise<StripePaymentList> {
    return apiClient.get<StripePaymentList>(
      `${BASE_PATH}/${encodeURIComponent(organizationId)}/payments${toListQuery(params)}`,
      options
    );
  },

  getPayment(
    organizationId: string,
    paymentId: string,
    options?: RequestOptions
  ): Promise<StripePayment> {
    return apiClient.get<StripePayment>(
      `${BASE_PATH}/${encodeURIComponent(organizationId)}/payments/${encodeURIComponent(paymentId)}`,
      options
    );
  },
});
