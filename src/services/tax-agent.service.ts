/**
 * Tax Agent API Service
 * Handles tax obligations and the filing runs the tax agent creates for them.
 */

import type { ApiClient } from '../client';
import type { RequestOptions } from '../config';
import type {
  TaxFilingRun,
  TaxFilingRunList,
  TaxFilingRunListQuery,
  TaxObligation,
  TaxObligationCreateDto,
  TaxObligationList,
  TaxObligationUpdateDto,
} from '../types/api';

function spacePath(spaceId: string, ...segments: string[]): string {
  const base = `spaces/${encodeURIComponent(spaceId)}/tax`;
  return segments.length > 0
    ? `${base}/${segments.map(encodeURIComponent).join('/')}`
    : base;
}

export const create = (apiClient: ApiClient) => ({
  listObligations(
    spaceId: string,
    options?: RequestOptions
  ): Promise<TaxObligationList> {
    return apiClient.get<TaxObligationList>(spacePath(spaceId, 'obligations'), options);
  },

  getObligation(
    spaceId: string,
    obligationId: string,
    options?: RequestOptions
  ): Promise<TaxObligation> {
    return apiClient.get<TaxObligation>(
      spacePath(spaceId, 'obligations', obligationId),
      options
    );
  },

  createObligation(
    spaceId: string,
    data: TaxObligationCreateDto,
    options?: RequestOptions
  ): Promise<TaxObligation> {
    return apiClient.post<TaxObligation>(spacePath(spaceId, 'obligations'), data, options);
  },

  updateObligation(
    spaceId: string,
    obligationId: string,
    data: TaxObligationUpdateDto,
    options?: RequestOptions
  ): Promise<TaxObligation> {
    return apiClient.patch<TaxObligation>(
      spacePath(spaceId, 'obligations', obligationId),
      data,
      options
    );
  },

  deleteObligation(
    spaceId: string,
    obligationId: string,
    options?: RequestOptions
  ): Promise<boolean> {
    return apiClient.deleteWithStatus(
      spacePath(spaceId, 'obligations', obligationId),
      options
    );
  },

  listRuns(
    spaceId: string,
    params?: TaxFilingRunListQuery,
    options?: RequestOptions
  ): Promise<TaxFilingRunList> {
    return apiClient.get<TaxFilingRunList>(spacePath(spaceId, 'runs'), {
      ...options,
      params: params as Record<string, string | number | boolean>,
    });
  },

  getRun(
    spaceId: string,
    runId: string,
    options?: RequestOptions
  ): Promise<TaxFilingRun> {
    return apiClient.get<TaxFilingRun>(spacePath(spaceId, 'runs', runId), options);
  },

  /**
   * Approves the reviewed figures of a run so the agent can file them.
   * `figuresHash` is the hash of the figures the approver was shown.
   */
  approveRun(
    spaceId: string,
    runId: string,
    figuresHash?: string,
    options?: RequestOptions
  ): Promise<TaxFilingRun> {
    return apiClient.post<TaxFilingRun>(
      spacePath(spaceId, 'runs', runId, 'approve'),
      null,
      {
        ...options,
        params: { figuresHash },
      }
    );
  },

  cancelRun(
    spaceId: string,
    runId: string,
    options?: RequestOptions
  ): Promise<TaxFilingRun> {
    return apiClient.post<TaxFilingRun>(
      spacePath(spaceId, 'runs', runId, 'cancel'),
      null,
      options
    );
  },
});
