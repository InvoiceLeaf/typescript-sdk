/**
 * Billing API Service
 * Handles subscription plans, checkout and the billing portal of an organization.
 */

import type { ApiClient } from '../client';
import type { RequestOptions } from '../config';
import type {
  BillingPlans,
  CheckoutCompleteDto,
  CheckoutSession,
  CheckoutSessionRequestDto,
  PortalSession,
} from '../types/api';

function billingPath(organizationId: string, ...segments: string[]): string {
  return `organizations/${encodeURIComponent(organizationId)}/billing/${segments.join('/')}`;
}

export const create = (apiClient: ApiClient) => ({
  getPlans(organizationId: string, options?: RequestOptions): Promise<BillingPlans> {
    return apiClient.get<BillingPlans>(billingPath(organizationId, 'plans'), options);
  },

  createCheckoutSession(
    organizationId: string,
    data: CheckoutSessionRequestDto,
    options?: RequestOptions
  ): Promise<CheckoutSession> {
    return apiClient.post<CheckoutSession>(
      billingPath(organizationId, 'checkout'),
      data,
      options
    );
  },

  completeCheckout(
    organizationId: string,
    data: CheckoutCompleteDto,
    options?: RequestOptions
  ): Promise<BillingPlans> {
    return apiClient.post<BillingPlans>(
      billingPath(organizationId, 'checkout', 'complete'),
      data,
      options
    );
  },

  createPortalSession(
    organizationId: string,
    options?: RequestOptions
  ): Promise<PortalSession> {
    return apiClient.post<PortalSession>(
      billingPath(organizationId, 'portal'),
      null,
      options
    );
  },
});
