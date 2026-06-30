import axios, { AxiosInstance } from 'axios';

export interface ApiResponse {
  status: number;
  body: any;
}

/**
 * Thin wrapper around axios used by API step definitions.
 * Centralizing requests here keeps step definitions clean and makes it
 * trivial to swap base URLs, add auth headers, or add retry logic later.
 */
export class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: process.env.API_BASE_URL || 'https://reqres.in',
      // reqres.in requires a free API key header as of their v1 API changes
      headers: { 'x-api-key': 'reqres-free-v1' },
      // Don't throw on non-2xx so we can assert status codes ourselves
      validateStatus: () => true,
    });
  }

  async get(endpoint: string): Promise<ApiResponse> {
    const res = await this.client.get(endpoint);
    return { status: res.status, body: res.data };
  }

  async post(endpoint: string, data: unknown): Promise<ApiResponse> {
    const res = await this.client.post(endpoint, data);
    return { status: res.status, body: res.data };
  }

  async put(endpoint: string, data: unknown): Promise<ApiResponse> {
    const res = await this.client.put(endpoint, data);
    return { status: res.status, body: res.data };
  }

  async delete(endpoint: string): Promise<ApiResponse> {
    const res = await this.client.delete(endpoint);
    return { status: res.status, body: res.data };
  }
}
