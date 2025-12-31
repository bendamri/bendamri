import { shopifyClient } from '../client/shopify';
import { displaySuccess, displayError, displayTable, formatPrice } from '../utils/display';

export interface Product {
  id?: number;
  title: string;
  body_html?: string;
  vendor?: string;
  product_type?: string;
  variants?: ProductVariant[];
  status?: string;
}

export interface ProductVariant {
  id?: number;
  price: string;
  sku?: string;
  inventory_quantity?: number;
}

export class ProductsModule {
  async listProducts(limit: number = 50) {
    try {
      const data = await shopifyClient.get('/products.json', { limit });
      const products = data.products;

      displaySuccess(`נמצאו ${products.length} מוצרים`);

      const tableData = products.map((p: any) => [
        p.id,
        p.title,
        p.vendor || 'N/A',
        p.product_type || 'N/A',
        p.status || 'active',
        formatPrice(p.variants[0]?.price || 0),
      ]);

      displayTable(tableData, ['ID', 'שם', 'ספק', 'סוג', 'סטטוס', 'מחיר']);
      return products;
    } catch (error: any) {
      displayError(`שגיאה בשליפת מוצרים: ${error.message}`);
      throw error;
    }
  }

  async getProduct(productId: number) {
    try {
      const data = await shopifyClient.get(`/products/${productId}.json`);
      displaySuccess('המוצר נמצא');
      return data.product;
    } catch (error: any) {
      displayError(`שגיאה בשליפת מוצר: ${error.message}`);
      throw error;
    }
  }

  async createProduct(product: Product) {
    try {
      const data = await shopifyClient.post('/products.json', { product });
      displaySuccess(`מוצר נוצר בהצלחה! ID: ${data.product.id}`);
      return data.product;
    } catch (error: any) {
      displayError(`שגיאה ביצירת מוצר: ${error.message}`);
      throw error;
    }
  }

  async updateProduct(productId: number, updates: Partial<Product>) {
    try {
      const data = await shopifyClient.put(`/products/${productId}.json`, {
        product: updates,
      });
      displaySuccess(`מוצר ${productId} עודכן בהצלחה`);
      return data.product;
    } catch (error: any) {
      displayError(`שגיאה בעדכון מוצר: ${error.message}`);
      throw error;
    }
  }

  async deleteProduct(productId: number) {
    try {
      await shopifyClient.delete(`/products/${productId}.json`);
      displaySuccess(`מוצר ${productId} נמחק בהצלחה`);
    } catch (error: any) {
      displayError(`שגיאה במחיקת מוצר: ${error.message}`);
      throw error;
    }
  }

  async searchProducts(query: string) {
    try {
      const data = await shopifyClient.get('/products.json', {
        title: query,
        limit: 50
      });
      const products = data.products;
      displaySuccess(`נמצאו ${products.length} מוצרים עבור "${query}"`);

      const tableData = products.map((p: any) => [
        p.id,
        p.title,
        formatPrice(p.variants[0]?.price || 0),
      ]);

      displayTable(tableData, ['ID', 'שם', 'מחיר']);
      return products;
    } catch (error: any) {
      displayError(`שגיאה בחיפוש מוצרים: ${error.message}`);
      throw error;
    }
  }
}
