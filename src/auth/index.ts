export interface Authentication {
  getAuthHeaders(): Promise<Record<string, string>>;
}

export class ApiKeyAuth implements Authentication {
  constructor(
    private readonly apiKey: string,
    private readonly headerName: string = 'X-API-Key'
  ) {}

  async getAuthHeaders(): Promise<Record<string, string>> {
    return {
      [this.headerName]: this.apiKey,
    };
  }
}

export class BearerTokenAuth implements Authentication {
  constructor(
    private readonly tokenProvider: string | (() => Promise<string | null> | string | null)
  ) {}

  async getAuthHeaders(): Promise<Record<string, string>> {
    const token =
      typeof this.tokenProvider === 'function'
        ? await this.tokenProvider()
        : this.tokenProvider;

    if (!token) {
      return {};
    }

    return {
      Authorization: `Bearer ${token}`,
    };
  }
}

export class CompositeAuth implements Authentication {
  constructor(private readonly authProviders: Authentication[]) {}

  async getAuthHeaders(): Promise<Record<string, string>> {
    const headers: Record<string, string> = {};

    for (const auth of this.authProviders) {
      Object.assign(headers, await auth.getAuthHeaders());
    }

    return headers;
  }
}
