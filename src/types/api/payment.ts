/**
 * Payment Types
 * Payment tracking for accounting operations
 * Matches PaymentDto.java, PaymentCreateDto.java, PaymentUpdateDto.java, etc.
 */

import { ListParams } from './common';
import { Company } from './company';
import { PaymentMethod } from './payment-method';
import { Document } from './document';

/**
 * Payment status enum values
 * Matches PaymentStatus.java
 */
export type PaymentStatus = 'UNMATCHED' | 'MATCHED' | 'POSTED';

/**
 * Payment DTO
 * Matches PaymentDto.java
 */
export interface Payment {
  id?: string;
  userId?: string;
  lastUpdate?: number;
  created?: number;
  deleted?: boolean;
  spaceId?: string;
  companyId?: string;
  company?: Company;
  paymentDate?: string; // ISO 8601 format (YYYY-MM-DD)
  amount?: number;
  currency?: string;
  paymentMethodId?: string;
  paymentMethod?: PaymentMethod;
  reference?: string;
  bankAccount?: string;
  status?: PaymentStatus;
  journalEntryId?: string;
  notes?: string;
  // Computed fields
  allocatedAmount?: number;
  unallocatedAmount?: number;
  // Allocations (loaded on detail view)
  allocations?: PaymentAllocation[];
}

/**
 * Payment creation DTO
 * Matches PaymentCreateDto.java
 */
export interface PaymentCreateDto {
  spaceId?: string;
  companyId?: string;
  paymentDate?: string; // ISO 8601 format (YYYY-MM-DD)
  amount?: number;
  currency?: string;
  paymentMethodId?: string;
  reference?: string;
  bankAccount?: string;
  notes?: string;
}

/**
 * Payment update DTO
 * Matches PaymentUpdateDto.java
 */
export interface PaymentUpdateDto {
  companyId?: string;
  paymentDate?: string; // ISO 8601 format (YYYY-MM-DD)
  amount?: number;
  currency?: string;
  paymentMethodId?: string;
  reference?: string;
  bankAccount?: string;
  notes?: string;
}

/**
 * Payment allocation DTO
 * Matches PaymentAllocationDto.java
 */
export interface PaymentAllocation {
  id?: number;
  paymentId?: string;
  payment?: Payment;
  documentId?: string;
  document?: Document;
  allocatedAmount?: number;
  created?: number;
}

/**
 * Allocation creation DTO
 * Matches AllocationCreateDto.java
 */
export interface AllocationCreateDto {
  documentId: string;
  allocatedAmount: number;
}

/**
 * Payment list parameters
 * Matches PaymentListParams.java
 */
export interface PaymentListParams extends ListParams {
  spaceId?: string;
  companyId?: string;
  startDate?: string; // ISO 8601 format (YYYY-MM-DD)
  endDate?: string; // ISO 8601 format (YYYY-MM-DD)
  statuses?: PaymentStatus[];
  currency?: string;
}

/**
 * Payment list response
 * Matches PaymentList.java
 */
export interface PaymentList {
  items?: Payment[];
  params?: PaymentListParams;
  totalAmount?: number;
  totalAllocated?: number;
  totalUnallocated?: number;
}
