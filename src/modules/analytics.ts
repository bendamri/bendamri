import { shopifyClient } from '../client/shopify';
import { displaySuccess, displayError, displayTable, displayTitle, formatPrice } from '../utils/display';

export class AnalyticsModule {
  async getSalesReport(days: number = 30) {
    try {
      displayTitle(`דו"ח מכירות - ${days} ימים אחרונים`);

      const startDate = new Date();
      startDate.setDate(startDate.getDate() - days);

      const data = await shopifyClient.get('/orders.json', {
        created_at_min: startDate.toISOString(),
        status: 'any',
        limit: 250,
      });

      const orders = data.orders;

      const totalRevenue = orders.reduce(
        (sum: number, order: any) => sum + parseFloat(order.total_price),
        0
      );
      const totalOrders = orders.length;
      const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

      const statusBreakdown: any = {};
      orders.forEach((order: any) => {
        const status = order.financial_status || 'unknown';
        statusBreakdown[status] = (statusBreakdown[status] || 0) + 1;
      });

      console.log(`\nסך הכנסות: ${formatPrice(totalRevenue)}`);
      console.log(`מספר הזמנות: ${totalOrders}`);
      console.log(`ערך הזמנה ממוצע: ${formatPrice(avgOrderValue)}\n`);

      console.log('פילוח לפי סטטוס תשלום:');
      const statusData = Object.entries(statusBreakdown).map(([status, count]) => [
        status,
        count,
      ]);
      displayTable(statusData, ['סטטוס', 'כמות']);

      return {
        totalRevenue,
        totalOrders,
        avgOrderValue,
        statusBreakdown,
        orders,
      };
    } catch (error: any) {
      displayError(`שגיאה ביצירת דו"ח מכירות: ${error.message}`);
      throw error;
    }
  }

  async getTopProducts(limit: number = 10, days: number = 30) {
    try {
      displayTitle(`${limit} המוצרים הנמכרים ביותר - ${days} ימים אחרונים`);

      const startDate = new Date();
      startDate.setDate(startDate.getDate() - days);

      const data = await shopifyClient.get('/orders.json', {
        created_at_min: startDate.toISOString(),
        status: 'any',
        limit: 250,
      });

      const orders = data.orders;
      const productSales: any = {};

      orders.forEach((order: any) => {
        order.line_items?.forEach((item: any) => {
          const productId = item.product_id;
          if (!productSales[productId]) {
            productSales[productId] = {
              title: item.title,
              quantity: 0,
              revenue: 0,
            };
          }
          productSales[productId].quantity += item.quantity;
          productSales[productId].revenue += parseFloat(item.price) * item.quantity;
        });
      });

      const topProducts = Object.entries(productSales)
        .sort((a: any, b: any) => b[1].quantity - a[1].quantity)
        .slice(0, limit);

      const tableData = topProducts.map(([productId, data]: any, index) => [
        index + 1,
        productId,
        data.title,
        data.quantity,
        formatPrice(data.revenue),
      ]);

      displayTable(tableData, ['דירוג', 'Product ID', 'שם מוצר', 'כמות נמכרה', 'הכנסה']);

      return topProducts;
    } catch (error: any) {
      displayError(`שגיאה בשליפת מוצרים מובילים: ${error.message}`);
      throw error;
    }
  }

  async getCustomerStats() {
    try {
      displayTitle('סטטיסטיקות לקוחות');

      const data = await shopifyClient.get('/customers.json', { limit: 250 });
      const customers = data.customers;

      const totalCustomers = customers.length;
      const totalSpent = customers.reduce(
        (sum: number, customer: any) => sum + parseFloat(customer.total_spent || 0),
        0
      );
      const avgSpentPerCustomer = totalCustomers > 0 ? totalSpent / totalCustomers : 0;

      const customersWithOrders = customers.filter(
        (c: any) => c.orders_count > 0
      ).length;

      console.log(`\nסה"כ לקוחות: ${totalCustomers}`);
      console.log(`לקוחות עם הזמנות: ${customersWithOrders}`);
      console.log(`סה"כ הוצאות של לקוחות: ${formatPrice(totalSpent)}`);
      console.log(`הוצאה ממוצעת ללקוח: ${formatPrice(avgSpentPerCustomer)}\n`);

      return {
        totalCustomers,
        customersWithOrders,
        totalSpent,
        avgSpentPerCustomer,
      };
    } catch (error: any) {
      displayError(`שגיאה בשליפת סטטיסטיקות לקוחות: ${error.message}`);
      throw error;
    }
  }

  async getInventoryReport() {
    try {
      displayTitle('דו"ח מלאי');

      const data = await shopifyClient.get('/products.json', { limit: 250 });
      const products = data.products;

      let totalProducts = 0;
      let totalVariants = 0;
      let totalInventory = 0;
      let outOfStock = 0;
      let lowStock = 0;

      products.forEach((product: any) => {
        totalProducts++;
        product.variants?.forEach((variant: any) => {
          totalVariants++;
          const qty = variant.inventory_quantity || 0;
          totalInventory += qty;
          if (qty === 0) outOfStock++;
          else if (qty > 0 && qty <= 10) lowStock++;
        });
      });

      console.log(`\nסה"כ מוצרים: ${totalProducts}`);
      console.log(`סה"כ וריאציות: ${totalVariants}`);
      console.log(`סה"כ יחידות במלאי: ${totalInventory}`);
      console.log(`פריטים אזולי מלאי: ${outOfStock}`);
      console.log(`פריטים במלאי נמוך (1-10): ${lowStock}\n`);

      return {
        totalProducts,
        totalVariants,
        totalInventory,
        outOfStock,
        lowStock,
      };
    } catch (error: any) {
      displayError(`שגיאה ביצירת דו"ח מלאי: ${error.message}`);
      throw error;
    }
  }

  async getDashboard() {
    try {
      displayTitle('📊 לוח בקרה - Shopify Assistant');

      console.log('\n🛒 מכירות (30 ימים אחרונים)');
      await this.getSalesReport(30);

      console.log('\n👥 לקוחות');
      await this.getCustomerStats();

      console.log('\n📦 מלאי');
      await this.getInventoryReport();

      displaySuccess('\nלוח הבקרה הושלם!');
    } catch (error: any) {
      displayError(`שגיאה ביצירת לוח בקרה: ${error.message}`);
      throw error;
    }
  }
}
