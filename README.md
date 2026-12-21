# ShopSphere - Full-Stack E-Commerce Platform

Multi-portal marketplace application featuring Customer, Admin, Seller, and Delivery workflows, dual-mode persistence (MongoDB with automatic JSON document store fallback), real-time notifications, multi-step checkout (COD & mock UPI QR), visual order tracking, and printable GST tax invoices.

---

## Prerequisites

- Node.js 20+
- npm 10+
- Optional: MongoDB 7+ (automatically falls back to persistent JSON storage under `backend/data/store/` when MongoDB is unavailable)
- Optional: Docker & Docker Compose

---

## Local Setup

```bash
# Install backend and frontend dependencies
npm run install:all

# Configure environment variables
cp backend/.env.example backend/.env
```

Run the API and frontend in separate terminals:

```bash
# Terminal 1: Backend API (http://localhost:5000)
npm run dev:backend

# Terminal 2: Frontend Vite dev server (http://localhost:5173)
npm run dev:frontend
```

### Environment Variables (`backend/.env`)

| Variable | Description | Default |
|---|---|---|
| `PORT` | API server listening port | `5000` |
| `NODE_ENV` | Runtime environment (`development` / `production`) | `development` |
| `JWT_SECRET` | Secret key for signing JWT tokens (required in production) | dev fallback |
| `MONGODB_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/shopsphere` |

---

## Docker Quick Start

```bash
JWT_SECRET=your-secure-random-secret docker compose up --build
```

---

## Testing & Verification

```bash
# Run backend unit tests
npm run test:backend

# Build frontend for production
npm run build:frontend
```

---

## Platform Portals

- **Customer Storefront:** `/`
- **Admin Dashboard:** `/admin`
- **Seller Central:** `/seller`
- **Delivery Operations:** `/delivery`
- **Backend Health Check:** `GET /api/health`

## Demo Accounts (Development)

| Portal | Email | Password |
|---|---|---|
| **Customer** | `customer@shopsphere.com` | `customer123` |
| **Admin** | `admin@shopsphere.com` | `admin123` |
| **Seller** | `seller@shopsphere.com` | `seller123` |
| **Delivery** | `delivery@shopsphere.com` | `delivery123` |

*Delivery confirmation OTP for testing:* `1234`

## Sample Coupons

- `WELCOME10`: 10% off first order (Min ₹499)
- `FASHION15`: 15% off fashion & jewellery (Min ₹999)
- `SAVE20`: 20% off festive orders (Min ₹1,999)
- `FREESHIP`: Free express shipping waiver
