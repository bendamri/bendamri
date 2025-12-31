import axios, { AxiosInstance } from 'axios';
import { config } from '../config';

export class ShopifyClient {
  private client: AxiosInstance;
  private baseURL: string;

  constructor() {
    this.baseURL = `https://${config.shopifyStoreUrl}/admin/api/${config.shopifyApiVersion}`;
    this.client = axios.create({
      baseURL: this.baseURL,
      headers: {
        'X-Shopify-Access-Token': config.shopifyAccessToken,
        'Content-Type': 'application/json',
      },
    });
  }

  async get(endpoint: string, params?: any) {
    try {
      const response = await this.client.get(endpoint, { params });
      return response.data;
    } catch (error: any) {
      throw new Error(`GET ${endpoint} failed: ${error.message}`);
    }
  }

  async post(endpoint: string, data: any) {
    try {
      const response = await this.client.post(endpoint, data);
      return response.data;
    } catch (error: any) {
      throw new Error(`POST ${endpoint} failed: ${error.message}`);
    }
  }

  async put(endpoint: string, data: any) {
    try {
      const response = await this.client.put(endpoint, data);
      return response.data;
    } catch (error: any) {
      throw new Error(`PUT ${endpoint} failed: ${error.message}`);
    }
  }

  async delete(endpoint: string) {
    try {
      const response = await this.client.delete(endpoint);
      return response.data;
    } catch (error: any) {
      throw new Error(`DELETE ${endpoint} failed: ${error.message}`);
    }
  }
}

export const shopifyClient = new ShopifyClient();
