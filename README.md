# 🛍️ Shopify Assistant - עוזר מקיף לניהול חנות שופיפיי

עוזר שורת פקודה (CLI) מקיף לניהול חנות Shopify, כולל ניהול מוצרים, הזמנות, לקוחות, מלאי ודוחות אנליטיים.

## 🚀 התקנה

```bash
# התקנת dependencies
npm install

# בניית הפרויקט
npm run build
```

## ⚙️ הגדרות

1. העתק את קובץ ההגדרות לדוגמה:
```bash
cp .env.example .env
```

2. ערוך את קובץ `.env` והוסף את פרטי ה-Shopify שלך:
```
SHOPIFY_STORE_URL=your-store.myshopify.com
SHOPIFY_ACCESS_TOKEN=your-admin-api-access-token
SHOPIFY_API_VERSION=2024-01
```

### איך להשיג Shopify Access Token?

1. היכנס לחנות Shopify שלך
2. עבור ל-Settings > Apps and sales channels
3. לחץ על "Develop apps"
4. צור אפליקציה חדשה
5. הגדר הרשאות Admin API
6. צור Access Token

## 📖 שימוש

### לוח בקרה מקיף
```bash
npm run dev dashboard
```

---

## 📦 ניהול מוצרים

### הצג רשימת מוצרים
```bash
npm run dev products list
npm run dev products list --limit 100
```

### הצג מוצר ספציפי
```bash
npm run dev products get <product-id>
```

### חפש מוצרים
```bash
npm run dev products search "שם מוצר"
```

### מחק מוצר
```bash
npm run dev products delete <product-id>
```

---

## 🛒 ניהול הזמנות

### הצג רשימת הזמנות
```bash
npm run dev orders list
npm run dev orders list --limit 100
npm run dev orders list --status paid
```

### הצג הזמנה ספציפית
```bash
npm run dev orders get <order-id>
```

### בטל הזמנה
```bash
npm run dev orders cancel <order-id>
npm run dev orders cancel <order-id> --reason "customer"
```

### סמן הזמנה כמולאה
```bash
npm run dev orders fulfill <order-id>
```

---

## 👥 ניהול לקוחות

### הצג רשימת לקוחות
```bash
npm run dev customers list
npm run dev customers list --limit 100
```

### הצג לקוח ספציפי
```bash
npm run dev customers get <customer-id>
```

### חפש לקוחות
```bash
npm run dev customers search "john@example.com"
npm run dev customers search "John Doe"
```

### הצג לקוחות מובילים
```bash
npm run dev customers top
npm run dev customers top --limit 20
```

### מחק לקוח
```bash
npm run dev customers delete <customer-id>
```

---

## 📊 ניהול מלאי

### הצג רמות מלאי
```bash
npm run dev inventory levels
npm run dev inventory levels --location <location-id>
```

### הצג מיקומי מלאי
```bash
npm run dev inventory locations
```

### הצג פריטים במלאי נמוך
```bash
npm run dev inventory low-stock
npm run dev inventory low-stock --threshold 5
```

### הצג פריטים אזולי מלאי
```bash
npm run dev inventory out-of-stock
```

---

## 📈 דוחות ואנליטיקה

### לוח בקרה מקיף
```bash
npm run dev analytics dashboard
```

### דו"ח מכירות
```bash
npm run dev analytics sales
npm run dev analytics sales --days 7
npm run dev analytics sales --days 90
```

### מוצרים מובילים
```bash
npm run dev analytics top-products
npm run dev analytics top-products --limit 20 --days 7
```

### סטטיסטיקות לקוחות
```bash
npm run dev analytics customer-stats
```

### דו"ח מלאי
```bash
npm run dev analytics inventory-report
```

---

## 🏗️ מבנה הפרויקט

```
shopify-assistant/
├── src/
│   ├── cli.ts                 # ממשק שורת פקודה ראשי
│   ├── config.ts              # הגדרות ותצורה
│   ├── client/
│   │   └── shopify.ts         # Shopify API client
│   ├── modules/
│   │   ├── products.ts        # ניהול מוצרים
│   │   ├── orders.ts          # ניהול הזמנות
│   │   ├── customers.ts       # ניהול לקוחות
│   │   ├── inventory.ts       # ניהול מלאי
│   │   └── analytics.ts       # דוחות ואנליטיקה
│   └── utils/
│       └── display.ts         # עזרים להצגת מידע
├── package.json
├── tsconfig.json
├── .env.example
└── README.md
```

## 🔧 פקודות NPM

```bash
# הרצה במצב פיתוח
npm run dev [command]

# בנייה
npm run build

# הרצה אחרי בנייה
npm start [command]
```

## 🌟 תכונות

- ✅ ניהול מוצרים מלא (צפייה, חיפוש, יצירה, עדכון, מחיקה)
- ✅ ניהול הזמנות (צפייה, ביטול, סימון כמולאה)
- ✅ ניהול לקוחות (צפייה, חיפוש, לקוחות מובילים)
- ✅ ניהול מלאי (רמות מלאי, פריטים אזולים, מלאי נמוך)
- ✅ דוחות ואנליטיקה (מכירות, מוצרים מובילים, סטטיסטיקות)
- ✅ לוח בקרה מקיף
- ✅ תמיכה מלאה בעברית
- ✅ הצגת מידע בטבלאות מעוצבות

## 🛡️ אבטחה

- אל תשתף את קובץ `.env` שלך
- אל תעלה Access Token ל-Git
- השתמש בהרשאות מינימליות הנדרשות ב-Shopify App

## 📝 רישיון

MIT

## 👨‍💻 תמיכה

לשאלות ובעיות, פתח issue ב-GitHub.

---

**נוצר עם ❤️ עבור קהילת Shopify**
