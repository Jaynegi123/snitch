# Snitch

A full-stack e-commerce web application built with Node.js, Express, MongoDB, React, Redux Toolkit, and Tailwind CSS. It supports buyer and seller workflows, product variants with ImageKit media uploads, Google OAuth 2.0 authentication, wishlist/likes, cart management, and Razorpay payment integration.

## Tech Stack

- **Backend:** Node.js (ES Modules), Express 5, MongoDB & Mongoose, JWT (`jsonwebtoken`), `bcrypt`, `cookie-parser`, `express-validator`, `multer`, Passport (`passport-google-oauth20`), ImageKit (`@imagekit/nodejs`), Razorpay (`razorpay`)
- **Frontend:** React 19, Vite, Redux Toolkit, React Router, Tailwind CSS v4, Lucide React, `react-razorpay`

## Project Structure

```text
snitch/
├── backend/
│   ├── server.js               # Server entry point & DB connection
│   ├── package.json
│   ├── .env                    # Environment variables (not committed)
│   └── src/
│       ├── app.js              # Express app, CORS, Passport, routes & error handler
│       ├── config/             # Environment config & MongoDB connection
│       ├── controllers/        # Auth, product, and cart/payment controllers
│       ├── dao/                # Data access objects
│       ├── middlewares/        # JWT authentication & role middlewares
│       ├── models/             # Mongoose schemas (user, product, price, cart, like, payment)
│       ├── routes/             # API routes (/api/auth, /api/products, /api/cart)
│       ├── services/           # ImageKit storage & Razorpay order services
│       └── validator/          # Request validation rules
└── frontend/
    └── vite-project/
        ├── package.json
        ├── vite.config.js      # Vite config with /api proxy to http://localhost:3000
        └── src/
            ├── app/            # Router, Redux store, and layout
            ├── components/     # Protected route & Google OAuth button
            ├── features/       # Auth, product, cart, and shared UI modules
            ├── hook/           # Custom hooks
            └── services/       # API client services
```

## Features

- **Authentication & Roles:** Email/password registration and login with JWT cookies, plus Google OAuth 2.0 login. Supports `buyer` and `seller` roles.
- **Storefront & Search:** Product catalog browsing, detailed product views with variants, keyword search, and wishlist/like toggling.
- **Seller Dashboard:** Protected seller routes to create products, manage seller listings, and add product variants with multi-image uploads (up to 7 images per upload, max 5 MB each) stored on ImageKit.
- **Cart & Checkout:** Add products/variants to cart, increment or decrement quantities, create Razorpay orders, and verify payments.

## Prerequisites

- **Node.js** (v18+ recommended) and **npm**
- **MongoDB** database (local or MongoDB Atlas)
- **Google OAuth 2.0** credentials (for Google sign-in)
- **ImageKit** account keys (for product image uploads)
- **Razorpay** account keys (for checkout & payment verification)

## Environment Variables

Create a `.env` file inside the `backend/` directory (`backend/.env`). The following environment variable names are used in `.env`:

```env
PORT=
MONGO_URI=
JWT_secret=
googleclientid=
googleclientsecret=
imagekitpublicid=
imagekitprivateid=
Razorpaykeyid=
Razorpaysecret=
```

### Variable Reference

| Variable Name | Description |
| --- | --- |
| `PORT` | Port for the Express server (use `3000` to match the Vite `/api` proxy in `frontend/vite-project/vite.config.js`; defaults to `5000` if omitted) |
| `MONGO_URI` | MongoDB connection string (required) |
| `JWT_secret` | Secret key used to sign and verify JWT tokens (required) |
| `googleclientid` | Google OAuth 2.0 Client ID |
| `googleclientsecret` | Google OAuth 2.0 Client Secret |
| `imagekitpublicid` | ImageKit Public Key |
| `imagekitprivateid` | ImageKit Private Key (used for uploading product media) |
| `Razorpaykeyid` | Razorpay Key ID (used to create payment orders) |
| `Razorpaysecret` | Razorpay Key Secret (used to create orders and verify payment signatures) |

> **Note:** `backend/src/app.js` also supports an optional `GOOGLE_CALLBACK_URL` variable (defaults to `http://localhost:3000/api/auth/google/callback`) and accepts `http://localhost:5173` for CORS. No separate `.env` file is required for the frontend.

## Getting Started

### 1. Backend Setup

```bash
cd backend
npm install
npm run dev
```

The backend runs with `nodemon server.js` and listens on the configured `PORT` (recommended: `3000`).

### 2. Frontend Setup

Open a second terminal:

```bash
cd frontend/vite-project
npm install
npm run dev
```

The Vite development server starts on `http://localhost:5173` and proxies `/api` requests to `http://localhost:3000`.

### Available Scripts

- **Backend (`backend/package.json`):**
  - `npm run dev` — Start the backend server with `nodemon`
- **Frontend (`frontend/vite-project/package.json`):**
  - `npm run dev` — Start Vite dev server
  - `npm run build` — Build production bundle
  - `npm run lint` — Run `oxlint`
  - `npm run preview` — Preview production build

## API Overview

| Base Route | Endpoints |
| --- | --- |
| `/api/auth` | `POST /register`, `POST /login`, `GET /me`, `GET /google`, `GET /google/callback` |
| `/api/products` | `GET /`, `POST /`, `GET /seller`, `GET /me`, `GET /detail/:id`, `POST /:productId/varients`, `GET /like/:productId/:varientId`, `GET /search`, `GET /search/:productname` |
| `/api/cart` | `GET /`, `POST /add/:productId/:varientId`, `PATCH /quantity/increment/:productId/:varientId`, `PATCH /quantity/decrement/:productId/:varientId`, `POST /payment/create/order`, `POST /payment/verify/order` |

## Frontend Routes

- `/` — Home storefront
- `/login`, `/register` — Authentication pages
- `/product/:productId` — Product detail page
- `/search` — Product search
- `/cart` — Shopping cart & Razorpay checkout *(protected)*
- `/wishlist` — Liked products *(protected)*
- `/order/success` — Order confirmation page
- `/seller/dashboard`, `/seller/create-product`, `/seller/product/:productId` — Seller management *(protected, `seller` role)*
