#!/usr/bin/env node

import { Command } from 'commander';
import { validateConfig } from './config';
import { ProductsModule } from './modules/products';
import { OrdersModule } from './modules/orders';
import { CustomersModule } from './modules/customers';
import { InventoryModule } from './modules/inventory';
import { AnalyticsModule } from './modules/analytics';
import { displayError, displayInfo, displayTitle } from './utils/display';

const program = new Command();

const productsModule = new ProductsModule();
const ordersModule = new OrdersModule();
const customersModule = new CustomersModule();
const inventoryModule = new InventoryModule();
const analyticsModule = new AnalyticsModule();

program
  .name('shopify-assistant')
  .description('עוזר מקיף לניהול חנות שופיפיי')
  .version('1.0.0');

// ======= PRODUCTS =======
const products = program.command('products').description('ניהול מוצרים');

products
  .command('list')
  .description('הצג רשימת מוצרים')
  .option('-l, --limit <number>', 'מספר מוצרים להצגה', '50')
  .action(async (options) => {
    try {
      validateConfig();
      await productsModule.listProducts(parseInt(options.limit));
    } catch (error: any) {
      displayError(error.message);
    }
  });

products
  .command('get')
  .description('הצג מוצר לפי ID')
  .argument('<id>', 'מזהה המוצר')
  .action(async (id) => {
    try {
      validateConfig();
      const product = await productsModule.getProduct(parseInt(id));
      console.log(JSON.stringify(product, null, 2));
    } catch (error: any) {
      displayError(error.message);
    }
  });

products
  .command('search')
  .description('חפש מוצרים')
  .argument('<query>', 'מילת חיפוש')
  .action(async (query) => {
    try {
      validateConfig();
      await productsModule.searchProducts(query);
    } catch (error: any) {
      displayError(error.message);
    }
  });

products
  .command('delete')
  .description('מחק מוצר')
  .argument('<id>', 'מזהה המוצר למחיקה')
  .action(async (id) => {
    try {
      validateConfig();
      await productsModule.deleteProduct(parseInt(id));
    } catch (error: any) {
      displayError(error.message);
    }
  });

// ======= ORDERS =======
const orders = program.command('orders').description('ניהול הזמנות');

orders
  .command('list')
  .description('הצג רשימת הזמנות')
  .option('-s, --status <status>', 'סינון לפי סטטוס')
  .option('-l, --limit <number>', 'מספר הזמנות להצגה', '50')
  .action(async (options) => {
    try {
      validateConfig();
      await ordersModule.listOrders(options.status, parseInt(options.limit));
    } catch (error: any) {
      displayError(error.message);
    }
  });

orders
  .command('get')
  .description('הצג הזמנה לפי ID')
  .argument('<id>', 'מזהה ההזמנה')
  .action(async (id) => {
    try {
      validateConfig();
      const order = await ordersModule.getOrder(parseInt(id));
      console.log(JSON.stringify(order, null, 2));
    } catch (error: any) {
      displayError(error.message);
    }
  });

orders
  .command('cancel')
  .description('בטל הזמנה')
  .argument('<id>', 'מזהה ההזמנה')
  .option('-r, --reason <reason>', 'סיבת ביטול', 'customer')
  .action(async (id, options) => {
    try {
      validateConfig();
      await ordersModule.cancelOrder(parseInt(id), options.reason);
    } catch (error: any) {
      displayError(error.message);
    }
  });

orders
  .command('fulfill')
  .description('סמן הזמנה כמולאה')
  .argument('<id>', 'מזהה ההזמנה')
  .action(async (id) => {
    try {
      validateConfig();
      await ordersModule.fulfillOrder(parseInt(id));
    } catch (error: any) {
      displayError(error.message);
    }
  });

// ======= CUSTOMERS =======
const customers = program.command('customers').description('ניהול לקוחות');

customers
  .command('list')
  .description('הצג רשימת לקוחות')
  .option('-l, --limit <number>', 'מספר לקוחות להצגה', '50')
  .action(async (options) => {
    try {
      validateConfig();
      await customersModule.listCustomers(parseInt(options.limit));
    } catch (error: any) {
      displayError(error.message);
    }
  });

customers
  .command('get')
  .description('הצג לקוח לפי ID')
  .argument('<id>', 'מזהה הלקוח')
  .action(async (id) => {
    try {
      validateConfig();
      const customer = await customersModule.getCustomer(parseInt(id));
      console.log(JSON.stringify(customer, null, 2));
    } catch (error: any) {
      displayError(error.message);
    }
  });

customers
  .command('search')
  .description('חפש לקוחות')
  .argument('<query>', 'מילת חיפוש')
  .action(async (query) => {
    try {
      validateConfig();
      await customersModule.searchCustomers(query);
    } catch (error: any) {
      displayError(error.message);
    }
  });

customers
  .command('top')
  .description('הצג לקוחות מובילים')
  .option('-l, --limit <number>', 'מספר לקוחות להצגה', '10')
  .action(async (options) => {
    try {
      validateConfig();
      await customersModule.getTopCustomers(parseInt(options.limit));
    } catch (error: any) {
      displayError(error.message);
    }
  });

customers
  .command('delete')
  .description('מחק לקוח')
  .argument('<id>', 'מזהה הלקוח למחיקה')
  .action(async (id) => {
    try {
      validateConfig();
      await customersModule.deleteCustomer(parseInt(id));
    } catch (error: any) {
      displayError(error.message);
    }
  });

// ======= INVENTORY =======
const inventory = program.command('inventory').description('ניהול מלאי');

inventory
  .command('levels')
  .description('הצג רמות מלאי')
  .option('-l, --location <id>', 'מזהה מיקום')
  .action(async (options) => {
    try {
      validateConfig();
      const locationId = options.location ? parseInt(options.location) : undefined;
      await inventoryModule.getInventoryLevels(locationId);
    } catch (error: any) {
      displayError(error.message);
    }
  });

inventory
  .command('low-stock')
  .description('הצג פריטים במלאי נמוך')
  .option('-t, --threshold <number>', 'סף מלאי נמוך', '10')
  .action(async (options) => {
    try {
      validateConfig();
      await inventoryModule.getLowStockItems(parseInt(options.threshold));
    } catch (error: any) {
      displayError(error.message);
    }
  });

inventory
  .command('out-of-stock')
  .description('הצג פריטים אזולי מלאי')
  .action(async () => {
    try {
      validateConfig();
      await inventoryModule.getOutOfStockProducts();
    } catch (error: any) {
      displayError(error.message);
    }
  });

inventory
  .command('locations')
  .description('הצג מיקומי מלאי')
  .action(async () => {
    try {
      validateConfig();
      await inventoryModule.getLocations();
    } catch (error: any) {
      displayError(error.message);
    }
  });

// ======= ANALYTICS =======
const analytics = program.command('analytics').description('דוחות ואנליטיקה');

analytics
  .command('sales')
  .description('דו"ח מכירות')
  .option('-d, --days <number>', 'מספר ימים לאחור', '30')
  .action(async (options) => {
    try {
      validateConfig();
      await analyticsModule.getSalesReport(parseInt(options.days));
    } catch (error: any) {
      displayError(error.message);
    }
  });

analytics
  .command('top-products')
  .description('מוצרים מובילים')
  .option('-l, --limit <number>', 'מספר מוצרים', '10')
  .option('-d, --days <number>', 'מספר ימים לאחור', '30')
  .action(async (options) => {
    try {
      validateConfig();
      await analyticsModule.getTopProducts(parseInt(options.limit), parseInt(options.days));
    } catch (error: any) {
      displayError(error.message);
    }
  });

analytics
  .command('customer-stats')
  .description('סטטיסטיקות לקוחות')
  .action(async () => {
    try {
      validateConfig();
      await analyticsModule.getCustomerStats();
    } catch (error: any) {
      displayError(error.message);
    }
  });

analytics
  .command('inventory-report')
  .description('דו"ח מלאי')
  .action(async () => {
    try {
      validateConfig();
      await analyticsModule.getInventoryReport();
    } catch (error: any) {
      displayError(error.message);
    }
  });

analytics
  .command('dashboard')
  .description('לוח בקרה מקיף')
  .action(async () => {
    try {
      validateConfig();
      await analyticsModule.getDashboard();
    } catch (error: any) {
      displayError(error.message);
    }
  });

// ======= MAIN =======
program
  .command('dashboard')
  .description('הצג לוח בקרה מקיף')
  .action(async () => {
    try {
      validateConfig();
      await analyticsModule.getDashboard();
    } catch (error: any) {
      displayError(error.message);
    }
  });

program.parse();
