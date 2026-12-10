import {
  ApiKeyAuth,
  Authentication,
  BearerTokenAuth,
  CompositeAuth,
} from './auth';
import { ApiClient, ApiClientConfig } from './client';
import {
  createAccountingService,
  createBankService,
  createBarcodeService,
  createBillingService,
  createCategoryService,
  createCompanyService,
  createDocumentService,
  createExportService,
  createIntegrationService,
  createInvoiceSeriesService,
  createInvoiceTemplateService,
  createOrganizationService,
  createPaymentMethodService,
  createProfileService,
  createReminderService,
  createSearchService,
  createSpaceMemberService,
  createSpaceService,
  createStatisticsService,
  createTagService,
  createTaxAgentService,
} from './services';

export * from './auth';
export * from './client';
export * from './config';
export * from './errors';
export * from './services';
export * from './types';

export interface InvoiceLeafClientOptions extends Omit<ApiClientConfig, 'authentication'> {
  apiKey?: string;
  accessToken?: string | (() => Promise<string | null> | string | null);
  authentication?: Authentication;
}

export class InvoiceLeafClient {
  private readonly apiClient: ApiClient;

  public readonly accounting: ReturnType<typeof createAccountingService>;
  public readonly bank: ReturnType<typeof createBankService>;
  public readonly barcodes: ReturnType<typeof createBarcodeService>;
  public readonly billing: ReturnType<typeof createBillingService>;
  public readonly categories: ReturnType<typeof createCategoryService>;
  public readonly companies: ReturnType<typeof createCompanyService>;
  public readonly documents: ReturnType<typeof createDocumentService>;
  public readonly exports: ReturnType<typeof createExportService>;
  public readonly integrations: ReturnType<typeof createIntegrationService>;
  public readonly invoiceSeries: ReturnType<typeof createInvoiceSeriesService>;
  public readonly invoiceTemplates: ReturnType<typeof createInvoiceTemplateService>;
  public readonly organizations: ReturnType<typeof createOrganizationService>;
  public readonly paymentMethods: ReturnType<typeof createPaymentMethodService>;
  public readonly profiles: ReturnType<typeof createProfileService>;
  public readonly reminders: ReturnType<typeof createReminderService>;
  public readonly search: ReturnType<typeof createSearchService>;
  public readonly spaces: ReturnType<typeof createSpaceService>;
  public readonly spaceMembers: ReturnType<typeof createSpaceMemberService>;
  public readonly statistics: ReturnType<typeof createStatisticsService>;
  public readonly tags: ReturnType<typeof createTagService>;
  public readonly tax: ReturnType<typeof createTaxAgentService>;

  constructor(options: InvoiceLeafClientOptions = {}) {
    const { authentication, apiKey, accessToken, ...config } = options;

    this.apiClient = new ApiClient({
      ...config,
      authentication: this.resolveAuthentication({
        authentication,
        apiKey,
        accessToken,
      }),
    });

    this.accounting = createAccountingService(this.apiClient);
    this.bank = createBankService(this.apiClient);
    this.barcodes = createBarcodeService(this.apiClient);
    this.billing = createBillingService(this.apiClient);
    this.categories = createCategoryService(this.apiClient);
    this.companies = createCompanyService(this.apiClient);
    this.documents = createDocumentService(this.apiClient);
    this.exports = createExportService(this.apiClient);
    this.integrations = createIntegrationService(this.apiClient);
    this.invoiceSeries = createInvoiceSeriesService(this.apiClient);
    this.invoiceTemplates = createInvoiceTemplateService(this.apiClient);
    this.organizations = createOrganizationService(this.apiClient);
    this.paymentMethods = createPaymentMethodService(this.apiClient);
    this.profiles = createProfileService(this.apiClient);
    this.reminders = createReminderService(this.apiClient);
    this.search = createSearchService(this.apiClient);
    this.spaces = createSpaceService(this.apiClient);
    this.spaceMembers = createSpaceMemberService(this.apiClient);
    this.statistics = createStatisticsService(this.apiClient);
    this.tags = createTagService(this.apiClient);
    this.tax = createTaxAgentService(this.apiClient);
  }

  get httpClient(): ApiClient {
    return this.apiClient;
  }

  private resolveAuthentication(options: {
    authentication?: Authentication;
    apiKey?: string;
    accessToken?: string | (() => Promise<string | null> | string | null);
  }): Authentication | undefined {
    const providers: Authentication[] = [];

    if (options.authentication) {
      providers.push(options.authentication);
    }

    if (options.apiKey) {
      providers.push(new ApiKeyAuth(options.apiKey));
    }

    if (options.accessToken) {
      providers.push(new BearerTokenAuth(options.accessToken));
    }

    if (providers.length === 0) {
      return undefined;
    }

    if (providers.length === 1) {
      return providers[0];
    }

    return new CompositeAuth(providers);
  }
}

export function createClient(options?: InvoiceLeafClientOptions): InvoiceLeafClient {
  return new InvoiceLeafClient(options);
}
