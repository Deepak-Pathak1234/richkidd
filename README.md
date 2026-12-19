# RICHKIDD Perfumes — Production-Ready MERN E-Commerce Platform

A luxury fragrance e-commerce platform for **RICHKIDD Perfumes (Batch 001)** featuring four 20ml Eau De Parfum signatures (**Alpha**, **Main Character**, **Soft Petals**, and **Badass Diva**), a 5-stage GSAP + ScrollTrigger bottle scroll experience, full shopping cart & wishlist persistence, Razorpay INR checkout verification & webhooks, and a protected `/admin` executive dashboard.

---

## Technology Stack

- **Frontend (`client/`)**: React 19, Vite 6, Tailwind CSS v4, GSAP + ScrollTrigger, Framer Motion, React Router DOM v7, Axios, Lucide React
- **Backend (`server/`)**: Node.js, Express.js, MongoDB + Mongoose, Razorpay Node SDK, JWT (HttpOnly cookies + double-submit CSRF), bcryptjs, Helmet, express-rate-limit, express-validator

---

## Project Structure

```text
richkidd/
├── client/                 # React + Vite frontend
│   ├── public/             # favicon.svg, robots.txt, sitemap.xml
│   ├── vercel.json         # Vercel SPA routing + security & asset cache headers
│   └── src/
│       ├── assets/bottles/ # Real RICHKIDD product posters & WebP bottle cutouts
│       ├── components/
│       │   ├── admin/      # DashboardOverview, SalesOverview, Product/Inventory/Order/Customer UI
│       │   ├── cart/       # CartItem
│       │   ├── checkout/   # CheckoutForm, OrderSummary
│       │   ├── common/     # Seo, LuxuryButton, QuantitySelector, PageTransition, SectionHeading
│       │   ├── fragrance/  # FragranceCard, OlfactivePyramid
│       │   ├── home/       # HeroToCollectionShowcase (GSAP), Story, Categories, Best Sellers, etc.
│       │   ├── layout/     # Navbar, Footer, CartDrawer, MainLayout
│       │   ├── product/    # ProductGallery
│       │   ├── shop/       # SearchBar, ProductFilters, ProductCard, ProductGrid
│       │   └── wishlist/   # WishlistItem
│       ├── context/        # AuthContext, CartContext, WishlistContext
│       ├── pages/          # Home, Shop, ProductDetail, Collection, Maison, Contact, Cart, Wishlist, Checkout, Account, Admin
│       └── services/       # Axios HTTP client + API wrappers + asset hydrators
├── server/                 # Node.js + Express + Mongoose MVC API
│   ├── config/             # DB connection & fail-fast production env validation
│   ├── controllers/        # auth, product, cart, wishlist, order, payment, admin
│   ├── middleware/         # JWT protect, authorizeAdmin, verifyCsrf, sanitizeInputs, validation, errors
│   ├── models/             # User, Product, Category, Cart, Wishlist, Order, WebhookEvent
│   ├── routes/             # API routers
│   ├── services/           # seedService, cartService, orderService, paymentService
│   ├── utils/              # ApiError, asyncHandler, tokenUtils
│   └── validators/         # express-validator request schemas
└── render.yaml             # Render Web Service deployment blueprint
```

---

## Environment Variables

Create real `.env` files locally or in your hosting dashboard from `client/.env.example` and `server/.env.example`. **Never commit real `.env` secrets to Git.**

### Backend (`server/.env`)
| Variable | Description |
|---|---|
| `NODE_ENV` | `development` locally, `production` when deployed |
| `PORT` | API port (default `5000`) |
| `MONGODB_URI` | MongoDB local or MongoDB Atlas SRV connection string |
| `JWT_SECRET` | Strong random secret (`>= 24` chars required in production) |
| `JWT_EXPIRES_IN` | JWT expiration (default `7d`) |
| `CLIENT_URL` | Allowed frontend origin(s), comma-separated (e.g., `https://richkidd.vercel.app`) |
| `COOKIE_DOMAIN` | Optional cookie domain when sharing a custom apex domain (leave empty for cross-origin Vercel/Render) |
| `ADMIN_SEED_EMAIL` | Initial admin email created securely on startup if missing |
| `ADMIN_SEED_PASSWORD` | Initial admin password (`bcrypt` hashed automatically) |
| `ADMIN_SEED_NAME` | Admin display name |
| `ADMIN_SEED_PHONE` | Admin contact number |
| `RAZORPAY_MODE` | `test` or `live` |
| `RAZORPAY_KEY_ID` | Razorpay Key ID (`rzp_test_...` or `rzp_live_...`) |
| `RAZORPAY_KEY_SECRET` | Razorpay Key Secret (backend only) |
| `RAZORPAY_WEBHOOK_SECRET` | Razorpay Webhook Secret (backend only) |
| `CLOUDINARY_*` | Optional Cloudinary credentials if adding admin image upload middleware |

### Frontend (`client/.env`)
| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend base URL without trailing `/api` (e.g., `https://richkidd-api.onrender.com`) |

---

## Local Development Setup

### 1. Prerequisites
- **Node.js** `v20+`
- **MongoDB** running locally (`mongodb://127.0.0.1:27017`) or a **MongoDB Atlas** cluster URI

### 2. Backend (`server/`)
```bash
cd server
npm install
cp .env.example .env
# Fill MONGODB_URI, JWT_SECRET, CLIENT_URL=http://localhost:5173, ADMIN_SEED_EMAIL, ADMIN_SEED_PASSWORD
npm run dev
```

### 3. Frontend (`client/`)
```bash
cd client
npm install
cp .env.example .env
# Set VITE_API_URL=http://localhost:5000
npm run dev
```

---

## Admin Account Creation

Public registration (`/api/auth/register`) strictly hardcodes `role: 'customer'` and never allows self-promotion to admin. To provision the initial admin safely:
1. Set `ADMIN_SEED_EMAIL` and a strong `ADMIN_SEED_PASSWORD` in `server/.env` (or Render Environment Variables).
2. Boot the server — `seedService.js` hashes the password with `bcryptjs` (salt rounds `12`) and creates or links the admin account automatically.
3. Sign in at `/account`, then click **Open Admin Dashboard** (or visit `/admin`).

---

## Razorpay Test & Live Configuration

1. In [Razorpay Dashboard](https://dashboard.razorpay.com/), create API keys in **Test Mode** (`rzp_test_...`) first, and test full checkout flows before switching to **Live Mode** (`rzp_live_...`).
2. Add `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `RAZORPAY_WEBHOOK_SECRET` to `server/.env` / Render environment variables. Never put `RAZORPAY_KEY_SECRET` or `RAZORPAY_WEBHOOK_SECRET` into frontend code.
3. Configure your Razorpay Webhook URL to:
   ```text
   https://<your-backend-domain>/api/payments/webhook
   ```
   Enable events: `payment.captured`, `order.paid`, `payment.failed`, `refund.created`.
4. **Local Development Fallback**: When `NODE_ENV=development` and real Razorpay keys are absent, checkout runs in **Test Simulation Mode** with real server-side HMAC-SHA256 verification and post-payment stock deduction.

---

## Build Commands

- **Frontend Production Build**:
  ```bash
  cd client
  npm run build
  ```
- **Backend Production Start**:
  ```bash
  cd server
  npm start
  ```

---

## Production Deployment Steps (MongoDB Atlas + Render + Vercel)

1. **Database — MongoDB Atlas**:
   - Create a cluster, add a dedicated database user, restrict/configure network access for Render, and copy your `MONGODB_URI`.
2. **Backend — Render (`server/`)**:
   - Connect this repository to Render using [`render.yaml`](render.yaml) (or create a Node Web Service with Root Directory `server`, Build Command `npm install`, Start Command `npm start`, Health Check Path `/api/health`).
   - Add all required environment variables (`NODE_ENV=production`, `MONGODB_URI`, strong `JWT_SECRET`, `CLIENT_URL=https://<your-vercel-domain>`, `ADMIN_SEED_*`, `RAZORPAY_*`).
   - Deploy and verify `https://<your-render-domain>/api/health` returns `200 OK` with `"database": "connected"`.
3. **Frontend — Vercel (`client/`)**:
   - Import the repository in Vercel with Root Directory `client`, Framework Preset `Vite`, Build Command `npm run build`, Output Directory `dist`.
   - Set `VITE_API_URL=https://<your-render-domain>` in Vercel Environment Variables.
   - `client/vercel.json` automatically enables SPA fallback rewrites, long-lived immutable asset caching, and security headers.
   - Update `CLIENT_URL` on Render if your Vercel production domain or custom domain changes, and update `<loc>` URLs in `client/public/sitemap.xml` & `robots.txt` to match your final custom domain.
4. **Razorpay Webhook**:
   - Register `https://<your-render-domain>/api/payments/webhook` in the Razorpay Dashboard using your matching `RAZORPAY_WEBHOOK_SECRET`.
