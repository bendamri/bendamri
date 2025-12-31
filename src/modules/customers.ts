import { shopifyClient } from '../client/shopify';
import { displaySuccess, displayError, displayTable, formatDate } from '../utils/display';

export interface Customer {
  id?: number;
  email: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  tags?: string;
  note?: string;
  total_spent?: string;
  orders_count?: number;
}

export class CustomersModule {
  async listCustomers(limit: number = 50) {
    try {
      const data = await shopifyClient.get('/customers.json', { limit });
      const customers = data.customers;

      displaySuccess(`נמצאו ${customers.length} לקוחות`);

      const tableData = customers.map((c: any) => [
        c.id,
        `${c.first_name || ''} ${c.last_name || ''}`.trim() || 'N/A',
        c.email,
        c.orders_count || 0,
        `$${parseFloat(c.total_spent || 0).toFixed(2)}`,
      ]);

      displayTable(tableData, ['ID', 'שם', 'אימייל', 'מספר הזמנות', 'סכום כולל']);
      return customers;
    } catch (error: any) {
      displayError(`שגיאה בשליפת לקוחות: ${error.message}`);
      throw error;
    }
  }

  async getCustomer(customerId: number) {
    try {
      const data = await shopifyClient.get(`/customers/${customerId}.json`);
      displaySuccess('הלקוח נמצא');
      return data.customer;
    } catch (error: any) {
      displayError(`שגיאה בשליפת לקוח: ${error.message}`);
      throw error;
    }
  }

  async searchCustomers(query: string) {
    try {
      const data = await shopifyClient.get('/customers/search.json', {
        query,
        limit: 50,
      });
      const customers = data.customers;
      displaySuccess(`נמצאו ${customers.length} לקוחות עבור "${query}"`);

      const tableData = customers.map((c: any) => [
        c.id,
        `${c.first_name || ''} ${c.last_name || ''}`.trim(),
        c.email,
      ]);

      displayTable(tableData, ['ID', 'שם', 'אימייל']);
      return customers;
    } catch (error: any) {
      displayError(`שגיאה בחיפוש לקוחות: ${error.message}`);
      throw error;
    }
  }

  async createCustomer(customer: Customer) {
    try {
      const data = await shopifyClient.post('/customers.json', { customer });
      displaySuccess(`לקוח נוצר בהצלחה! ID: ${data.customer.id}`);
      return data.customer;
    } catch (error: any) {
      displayError(`שגיאה ביצירת לקוח: ${error.message}`);
      throw error;
    }
  }

  async updateCustomer(customerId: number, updates: Partial<Customer>) {
    try {
      const data = await shopifyClient.put(`/customers/${customerId}.json`, {
        customer: updates,
      });
      displaySuccess(`לקוח ${customerId} עודכן בהצלחה`);
      return data.customer;
    } catch (error: any) {
      displayError(`שגיאה בעדכון לקוח: ${error.message}`);
      throw error;
    }
  }

  async deleteCustomer(customerId: number) {
    try {
      await shopifyClient.delete(`/customers/${customerId}.json`);
      displaySuccess(`לקוח ${customerId} נמחק בהצלחה`);
    } catch (error: any) {
      displayError(`שגיאה במחיקת לקוח: ${error.message}`);
      throw error;
    }
  }

  async getTopCustomers(limit: number = 10) {
    try {
      const data = await shopifyClient.get('/customers.json', {
        limit: 250,
      });
      const customers = data.customers
        .sort((a: any, b: any) => parseFloat(b.total_spent) - parseFloat(a.total_spent))
        .slice(0, limit);

      displaySuccess(`${limit} הלקוחות המובילים:`);

      const tableData = customers.map((c: any, index: number) => [
        index + 1,
        `${c.first_name || ''} ${c.last_name || ''}`.trim(),
        c.email,
        c.orders_count,
        `$${parseFloat(c.total_spent).toFixed(2)}`,
      ]);

      displayTable(tableData, ['דירוג', 'שם', 'אימייל', 'הזמנות', 'סכום כולל']);
      return customers;
    } catch (error: any) {
      displayError(`שגיאה בשליפת לקוחות מובילים: ${error.message}`);
      throw error;
    }
  }
}
