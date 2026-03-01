import {
  ApiKeyAuth,
  Authentication,
  BearerTokenAuth,
  CompositeAuth,
} from './auth';
import { ApiClient, ApiClientConfig } from './client';
import {
  createAccountingService,
  createApiKeyService,
  createBarcodeService,
  createCategoryService,
  createChannelService,
  createCompanyService,
  createConversationService,
  createCurrencyService,
  createDashboardService,
  createDeviceService,
  createDocumentService,
  createExportService,
  createIntegrationInstallationService,
  createIntegrationOAuthService,
  createIntegrationService,
  createInvoiceSeriesService,
  createInvoiceTemplateService,
  createOAuthService,
  createOrganizationService,
  createPaymentMethodService,
  createPlaidService,
  createProfileService,
  createReminderService,
  createSetupService,
  createSpaceMemberService,
  createSpaceService,
  createStatisticsService,
  createTagService,
  createTelegramAuthService,
  createUIPlanService,
  createUsernameService,
  createWhatsAppService,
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
  public readonly apiKeys: ReturnType<typeof createApiKeyService>;
  public readonly barcodes: ReturnType<typeof createBarcodeService>;
  public readonly categories: ReturnType<typeof createCategoryService>;
  public readonly channels: ReturnType<typeof createChannelService>;
  public readonly companies: ReturnType<typeof createCompanyService>;
  public readonly conversations: ReturnType<typeof createConversationService>;
  public readonly currencies: ReturnType<typeof createCurrencyService>;
  public readonly dashboard: ReturnType<typeof createDashboardService>;
  public readonly devices: ReturnType<typeof createDeviceService>;
  public readonly documents: ReturnType<typeof createDocumentService>;
  public readonly exports: ReturnType<typeof createExportService>;
  public readonly integrations: ReturnType<typeof createIntegrationService>;
  public readonly integrationInstallations: ReturnType<typeof createIntegrationInstallationService>;
  public readonly integrationOAuth: ReturnType<typeof createIntegrationOAuthService>;
  public readonly invoiceSeries: ReturnType<typeof createInvoiceSeriesService>;
  public readonly invoiceTemplates: ReturnType<typeof createInvoiceTemplateService>;
  public readonly oauth: ReturnType<typeof createOAuthService>;
  public readonly organizations: ReturnType<typeof createOrganizationService>;
  public readonly paymentMethods: ReturnType<typeof createPaymentMethodService>;
  public readonly plaid: ReturnType<typeof createPlaidService>;
  public readonly profiles: ReturnType<typeof createProfileService>;
  public readonly reminders: ReturnType<typeof createReminderService>;
  public readonly setup: ReturnType<typeof createSetupService>;
  public readonly spaces: ReturnType<typeof createSpaceService>;
  public readonly spaceMembers: ReturnType<typeof createSpaceMemberService>;
  public readonly statistics: ReturnType<typeof createStatisticsService>;
  public readonly tags: ReturnType<typeof createTagService>;
  public readonly telegramAuth: ReturnType<typeof createTelegramAuthService>;
  public readonly uiPlans: ReturnType<typeof createUIPlanService>;
  public readonly usernames: ReturnType<typeof createUsernameService>;
  public readonly whatsApp: ReturnType<typeof createWhatsAppService>;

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
    this.apiKeys = createApiKeyService(this.apiClient);
    this.barcodes = createBarcodeService(this.apiClient);
    this.categories = createCategoryService(this.apiClient);
    this.channels = createChannelService(this.apiClient);
    this.companies = createCompanyService(this.apiClient);
    this.conversations = createConversationService(this.apiClient);
    this.currencies = createCurrencyService(this.apiClient);
    this.dashboard = createDashboardService(this.apiClient);
    this.devices = createDeviceService(this.apiClient);
    this.documents = createDocumentService(this.apiClient);
    this.exports = createExportService(this.apiClient);
    this.integrations = createIntegrationService(this.apiClient);
    this.integrationInstallations = createIntegrationInstallationService(this.apiClient);
    this.integrationOAuth = createIntegrationOAuthService(this.apiClient);
    this.invoiceSeries = createInvoiceSeriesService(this.apiClient);
    this.invoiceTemplates = createInvoiceTemplateService(this.apiClient);
    this.oauth = createOAuthService(this.apiClient);
    this.organizations = createOrganizationService(this.apiClient);
    this.paymentMethods = createPaymentMethodService(this.apiClient);
    this.plaid = createPlaidService(this.apiClient);
    this.profiles = createProfileService(this.apiClient);
    this.reminders = createReminderService(this.apiClient);
    this.setup = createSetupService(this.apiClient);
    this.spaces = createSpaceService(this.apiClient);
    this.spaceMembers = createSpaceMemberService(this.apiClient);
    this.statistics = createStatisticsService(this.apiClient);
    this.tags = createTagService(this.apiClient);
    this.telegramAuth = createTelegramAuthService(this.apiClient);
    this.uiPlans = createUIPlanService(this.apiClient);
    this.usernames = createUsernameService(this.apiClient);
    this.whatsApp = createWhatsAppService(this.apiClient);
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
