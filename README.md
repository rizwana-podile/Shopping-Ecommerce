# ShopSphere - Full-Stack E-Commerce Platform

Production-style Indian marketplace application inspired by Flipkart and Amazon with complete 4-portal architecture (Customer, Admin, Seller, Delivery), 107 realistic seeded products, dual-mode database engine, real notifications, multi-step checkout with COD & mock UPI QR payments, visual order tracking timeline, and printable GST tax invoices.

---

## 🚀 Quick Start (1-Click)

- Double-click **`start.bat`** to start both Backend (Port 5001) and Frontend (Port 5174) and open your browser automatically.
- Double-click **`stop.bat`** to cleanly stop ShopSphere services without affecting any other projects.

---

## 💻 Manual Commands

If you prefer starting services via terminal:

### Terminal 1: Backend
```cmd
cd backend
node server.js
```
*Runs on: `http://localhost:5001`*

### Terminal 2: Frontend
```cmd
cd frontend
npm run dev
```
*Runs on: `http://localhost:5174`*

---

## 🌐 Platform URLs

- **Customer Shopping App:** [http://localhost:5174/](http://localhost:5174/)
- **Admin Dashboard:** [http://localhost:5174/admin](http://localhost:5174/admin)
- **Seller Central:** [http://localhost:5174/seller](http://localhost:5174/seller)
- **Delivery Operations:** [http://localhost:5174/delivery](http://localhost:5174/delivery)
- **Backend API Health:** [http://localhost:5001/api/health](http://localhost:5001/api/health)

---

## 🔑 One-Click Demo Accounts

Use the **1-Click Demo Switcher** bar at the top of the webpage, or log in with these credentials:

| Portal | Email | Password | URL |
| :--- | :--- | :--- | :--- |
| **Customer** | `customer@shopsphere.com` | `customer123` | [http://localhost:5174/](http://localhost:5174/) |
| **Admin** | `admin@shopsphere.com` | `admin123` | [http://localhost:5174/admin](http://localhost:5174/admin) |
| **Seller** | `seller@shopsphere.com` | `seller123` | [http://localhost:5174/seller](http://localhost:5174/seller) |
| **Delivery Agent** | `delivery@shopsphere.com` | `delivery123` | [http://localhost:5174/delivery](http://localhost:5174/delivery) |

*Courier Delivery OTP for testing:* **`1234`**

---

## 🏷️ Test Coupons Available
- `WELCOME10`: 10% off on first order (Min ₹499)
- `FASHION15`: 15% off on fashion & jewellery (Min ₹999)
- `SAVE20`: 20% off on festive orders (Min ₹1,999)
- `FREESHIP`: Free express shipping waiver

---

## 🐳 Docker & Testing

```bash
JWT_SECRET=your_secure_secret docker compose up -d --build
```

Run backend unit tests:
```bash
cd backend
node --test tests/unit/*.test.js
```
