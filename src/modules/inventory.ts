import { shopifyClient } from '../client/shopify';
import { displaySuccess, displayError, displayTable, displayWarning } from '../utils/display';

export class InventoryModule {
  async getInventoryLevels(locationId?: number) {
    try {
      const params: any = { limit: 250 };
      if (locationId) {
        params.location_ids = locationId;
      }

      const data = await shopifyClient.get('/inventory_levels.json', params);
      const levels = data.inventory_levels;

      displaySuccess(`נמצאו ${levels.length} רמות מלאי`);
      return levels;
    } catch (error: any) {
      displayError(`שגיאה בשליפת רמות מלאי: ${error.message}`);
      throw error;
    }
  }

  async getLowStockItems(threshold: number = 10) {
    try {
      const data = await shopifyClient.get('/products.json', { limit: 250 });
      const products = data.products;

      const lowStockProducts: any[] = [];

      products.forEach((product: any) => {
        product.variants.forEach((variant: any) => {
          if (variant.inventory_quantity !== null && variant.inventory_quantity <= threshold) {
            lowStockProducts.push({
              productId: product.id,
              productTitle: product.title,
              variantId: variant.id,
              sku: variant.sku || 'N/A',
              quantity: variant.inventory_quantity,
            });
          }
        });
      });

      if (lowStockProducts.length === 0) {
        displaySuccess('אין מוצרים במלאי נמוך');
      } else {
        displayWarning(`נמצאו ${lowStockProducts.length} פריטים במלאי נמוך (מתחת ל-${threshold})`);

        const tableData = lowStockProducts.map((item) => [
          item.productId,
          item.productTitle,
          item.sku,
          item.quantity,
        ]);

        displayTable(tableData, ['Product ID', 'שם מוצר', 'SKU', 'כמות במלאי']);
      }

      return lowStockProducts;
    } catch (error: any) {
      displayError(`שגיאה בבדיקת מלאי נמוך: ${error.message}`);
      throw error;
    }
  }

  async updateInventory(inventoryItemId: number, locationId: number, quantity: number) {
    try {
      const data = await shopifyClient.post('/inventory_levels/set.json', {
        inventory_item_id: inventoryItemId,
        location_id: locationId,
        available: quantity,
      });
      displaySuccess(`מלאי עודכן בהצלחה ל-${quantity} יחידות`);
      return data.inventory_level;
    } catch (error: any) {
      displayError(`שגיאה בעדכון מלאי: ${error.message}`);
      throw error;
    }
  }

  async adjustInventory(inventoryItemId: number, locationId: number, adjustment: number) {
    try {
      const data = await shopifyClient.post('/inventory_levels/adjust.json', {
        inventory_item_id: inventoryItemId,
        location_id: locationId,
        available_adjustment: adjustment,
      });
      displaySuccess(`מלאי הותאם ב-${adjustment} יחידות`);
      return data.inventory_level;
    } catch (error: any) {
      displayError(`שגיאה בהתאמת מלאי: ${error.message}`);
      throw error;
    }
  }

  async getLocations() {
    try {
      const data = await shopifyClient.get('/locations.json');
      const locations = data.locations;

      displaySuccess(`נמצאו ${locations.length} מיקומים`);

      const tableData = locations.map((loc: any) => [
        loc.id,
        loc.name,
        loc.city || 'N/A',
        loc.country || 'N/A',
        loc.active ? 'פעיל' : 'לא פעיל',
      ]);

      displayTable(tableData, ['ID', 'שם', 'עיר', 'מדינה', 'סטטוס']);
      return locations;
    } catch (error: any) {
      displayError(`שגיאה בשליפת מיקומים: ${error.message}`);
      throw error;
    }
  }

  async getOutOfStockProducts() {
    try {
      const data = await shopifyClient.get('/products.json', { limit: 250 });
      const products = data.products;

      const outOfStockProducts: any[] = [];

      products.forEach((product: any) => {
        product.variants.forEach((variant: any) => {
          if (variant.inventory_quantity === 0) {
            outOfStockProducts.push({
              productId: product.id,
              productTitle: product.title,
              variantId: variant.id,
              sku: variant.sku || 'N/A',
            });
          }
        });
      });

      if (outOfStockProducts.length === 0) {
        displaySuccess('אין מוצרים אזולי מלאי');
      } else {
        displayWarning(`נמצאו ${outOfStockProducts.length} פריטים אזולי מלאי`);

        const tableData = outOfStockProducts.map((item) => [
          item.productId,
          item.productTitle,
          item.sku,
        ]);

        displayTable(tableData, ['Product ID', 'שם מוצר', 'SKU']);
      }

      return outOfStockProducts;
    } catch (error: any) {
      displayError(`שגיאה בשליפת מוצרים אזולי מלאי: ${error.message}`);
      throw error;
    }
  }
}
