import dotenv from 'dotenv';

dotenv.config();

export const config = {
  shopifyStoreUrl: process.env.SHOPIFY_STORE_URL || '',
  shopifyAccessToken: process.env.SHOPIFY_ACCESS_TOKEN || '',
  shopifyApiVersion: process.env.SHOPIFY_API_VERSION || '2024-01',
};

export function validateConfig() {
  if (!config.shopifyStoreUrl) {
    throw new Error('SHOPIFY_STORE_URL is required in .env file');
  }
  if (!config.shopifyAccessToken) {
    throw new Error('SHOPIFY_ACCESS_TOKEN is required in .env file');
  }
}
