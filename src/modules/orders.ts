import { shopifyClient } from '../client/shopify';
import { displaySuccess, displayError, displayTable, formatPrice, formatDate } from '../utils/display';

export interface Order {
  id?: number;
  email?: string;
  total_price?: string;
  financial_status?: string;
  fulfillment_status?: string;
  created_at?: string;
}

export class OrdersModule {
  async listOrders(status?: string, limit: number = 50) {
    try {
      const params: any = { limit };
      if (status) {
        params.status = status;
      }

      const data = await shopifyClient.get('/orders.json', params);
      const orders = data.orders;

      displaySuccess(`נמצאו ${orders.length} הזמנות`);

      const tableData = orders.map((o: any) => [
        o.id,
        o.email || 'N/A',
        formatPrice(o.total_price),
        o.financial_status || 'N/A',
        o.fulfillment_status || 'unfulfilled',
        formatDate(o.created_at),
      ]);

      displayTable(tableData, ['ID', 'אימייל', 'סכום כולל', 'סטטוס תשלום', 'סטטוס משלוח', 'תאריך']);
      return orders;
    } catch (error: any) {
      displayError(`שגיאה בשליפת הזמנות: ${error.message}`);
      throw error;
    }
  }

  async getOrder(orderId: number) {
    try {
      const data = await shopifyClient.get(`/orders/${orderId}.json`);
      displaySuccess('ההזמנה נמצאה');
      return data.order;
    } catch (error: any) {
      displayError(`שגיאה בשליפת הזמנה: ${error.message}`);
      throw error;
    }
  }

  async updateOrder(orderId: number, updates: any) {
    try {
      const data = await shopifyClient.put(`/orders/${orderId}.json`, {
        order: updates,
      });
      displaySuccess(`הזמנה ${orderId} עודכנה בהצלחה`);
      return data.order;
    } catch (error: any) {
      displayError(`שגיאה בעדכון הזמנה: ${error.message}`);
      throw error;
    }
  }

  async cancelOrder(orderId: number, reason?: string) {
    try {
      const data = await shopifyClient.post(`/orders/${orderId}/cancel.json`, {
        reason: reason || 'customer',
      });
      displaySuccess(`הזמנה ${orderId} בוטלה בהצלחה`);
      return data.order;
    } catch (error: any) {
      displayError(`שגיאה בביטול הזמנה: ${error.message}`);
      throw error;
    }
  }

  async fulfillOrder(orderId: number) {
    try {
      const data = await shopifyClient.post(`/orders/${orderId}/fulfillments.json`, {
        fulfillment: {
          notify_customer: true,
        },
      });
      displaySuccess(`הזמנה ${orderId} סומנה כמולאה`);
      return data.fulfillment;
    } catch (error: any) {
      displayError(`שגיאה בסימון הזמנה כמולאה: ${error.message}`);
      throw error;
    }
  }

  async getOrdersByCustomer(customerId: number) {
    try {
      const data = await shopifyClient.get('/orders.json', {
        customer_id: customerId,
        limit: 250,
      });
      const orders = data.orders;
      displaySuccess(`נמצאו ${orders.length} הזמנות עבור לקוח ${customerId}`);
      return orders;
    } catch (error: any) {
      displayError(`שגיאה בשליפת הזמנות לקוח: ${error.message}`);
      throw error;
    }
  }
}
